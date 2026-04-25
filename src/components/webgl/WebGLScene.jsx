import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/* ── Shaders ──────────────────────────────────────────────────────── */
const VERT = /* glsl */ `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAG = /* glsl */ `
  precision mediump float;

  uniform float uTime;
  uniform float uScrollY;
  uniform vec2  uResolution;

  float hash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 17.5);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i),             hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2  m = mat2(1.6, 1.2, -1.2, 1.6);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p  = m * p;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    /* Subtle scroll drift — shifts the noise field upward as you scroll */
    p.y += uScrollY * 0.00022;

    float t = uTime * 0.038;

    /* Domain-warp FBM — two layers of warping for organic fluid look */
    vec2 q = vec2(
      fbm(p + t),
      fbm(p + vec2(5.2, 1.3) + t)
    );
    vec2 r = vec2(
      fbm(p + 4.0 * q + vec2(1.7, 9.2) + 0.14 * t),
      fbm(p + 4.0 * q + vec2(8.3, 2.8) + 0.11 * t)
    );
    float f = fbm(p + 4.0 * r);

    /* Colour palette — very dark with crimson + gold hints */
    vec3 dark    = vec3(0.030, 0.030, 0.034);
    vec3 crimson = vec3(0.416, 0.120, 0.116);
    vec3 gold    = vec3(0.716, 0.618, 0.433);

    vec3 col = mix(dark, crimson, clamp(f * f * f * 4.5, 0.0, 1.0) * 0.28);
    col = mix(col, gold, clamp(length(q), 0.0, 1.0) * 0.11);

    /* Radial vignette — keeps edges darker */
    float vig = 1.0 - smoothstep(0.28, 1.05, length(p) * 0.9);
    col *= vig;

    /* Hard brightness cap — background stays cinematic-dark */
    col = clamp(col, 0.0, 0.19);

    gl_FragColor = vec4(col, 1.0);
  }
`

/* ── Component ────────────────────────────────────────────────────── */
export default function WebGLScene() {
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    /* Scene + orthographic camera — maps clip space directly */
    const scene  = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    /* Full-screen plane geometry */
    const geo = new THREE.PlaneGeometry(2, 2)
    const mat = new THREE.ShaderMaterial({
      vertexShader:   VERT,
      fragmentShader: FRAG,
      uniforms: {
        uTime:       { value: 0 },
        uScrollY:    { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      },
      depthTest:  false,
      depthWrite: false,
    })

    scene.add(new THREE.Mesh(geo, mat))

    /* RAF loop */
    const startTime = performance.now()
    let animId

    function render() {
      animId = requestAnimationFrame(render)
      mat.uniforms.uTime.value       = (performance.now() - startTime) / 1000
      mat.uniforms.uScrollY.value    = window.scrollY
      renderer.render(scene, camera)
    }
    render()

    /* Resize handler */
    function onResize() {
      renderer.setSize(window.innerWidth, window.innerHeight)
      mat.uniforms.uResolution.value.set(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      geo.dispose()
      mat.dispose()
      container.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  )
}
