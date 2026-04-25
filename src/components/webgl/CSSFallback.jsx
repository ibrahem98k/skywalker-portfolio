/* CSS-only atmospheric background — two slow drifting blobs.
   Uses blob-drift-a / blob-drift-b keyframes already in index.css. */
export default function CSSFallback({ animate = true }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Crimson — top right */}
      <div style={{
        position: 'absolute',
        width: '700px', height: '700px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107,32,32,0.28) 0%, transparent 68%)',
        top: '-10%', right: '-8%',
        filter: 'blur(100px)',
        animation: animate ? 'blob-drift-a 24s ease-in-out infinite alternate' : 'none',
      }} />

      {/* Gold — bottom left */}
      <div style={{
        position: 'absolute',
        width: '580px', height: '580px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(184,160,112,0.16) 0%, transparent 68%)',
        bottom: '4%', left: '-7%',
        filter: 'blur(120px)',
        animation: animate ? 'blob-drift-b 30s ease-in-out infinite alternate' : 'none',
      }} />

      {/* Subtle crimson mid-left accent */}
      <div style={{
        position: 'absolute',
        width: '380px', height: '380px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107,32,32,0.12) 0%, transparent 70%)',
        top: '45%', left: '5%',
        filter: 'blur(80px)',
        animation: animate ? 'blob-drift-b 36s ease-in-out infinite alternate-reverse' : 'none',
      }} />
    </div>
  )
}
