import { Suspense, lazy, useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import { useReducedMotion } from './hooks/use-reduced-motion'
import Navbar from './components/layout/Navbar'
import CustomCursor from './components/cursor/CustomCursor'
import LoadingScreen from './components/loader/loading-screen'
import { LoaderProvider, useLoader } from './context/loader-context'
import { CursorProvider } from './context/cursor-context'
import { AudioProvider } from './context/audio-context'
import SectionNav from './components/layout/section-nav'
import SoundToggle from './components/ui/sound-toggle'
import GlobalBackground from './components/GlobalBackground'
import { registerLenis, unregisterLenis, lenisScrollTop } from './lib/lenis-scroll'

const HomePage          = lazy(() => import('./pages/home-page'))
const ProjectDetailPage = lazy(() => import('./pages/project-detail-page'))
const NotFoundPage      = lazy(() => import('./pages/not-found-page'))

/* ─── Page transition variants ──────────────────────────────────────────── */
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.0, 0.0, 0.2, 1.0] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.4, ease: [0.4, 0.0, 1.0, 1.0] },
  },
}

/* Wraps each page in AnimatePresence-aware motion.div.
   Instantly swaps content when reduced-motion is preferred. */
function PageWrapper({ children }) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) return children

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

/* ─── Lenis smooth-scroll manager ───────────────────────────────────────── */
/* Renders nothing — only manages the Lenis lifecycle and scroll resets.
   Lives inside BrowserRouter so useLocation is available. */
function LenisManager() {
  const location    = useLocation()
  const prefersReduced = useReducedMotion()
  const lenisRef    = useRef(null)

  useEffect(() => {
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })
    lenisRef.current = lenis
    registerLenis(lenis)

    let animId
    function raf(time) {
      lenis.raf(time)
      animId = requestAnimationFrame(raf)
    }
    animId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(animId)
      lenis.destroy()
      lenisRef.current = null
      unregisterLenis()
    }
  }, [prefersReduced])

  useEffect(() => {
    lenisScrollTop()
  }, [location.pathname])

  return null
}

/* ─── Animated route tree ───────────────────────────────────────────────── */
function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <PageWrapper>
              <ProjectDetailPage />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <NotFoundPage />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

/* ─── App shell (needs loader context — lives inside LoaderProvider) ─────── */
function AppShell() {
  const { loadingComplete, setLoadingComplete } = useLoader()

  return (
    <>
      <AnimatePresence>
        {!loadingComplete && (
          <LoadingScreen
            key="loading-screen"
            onComplete={() => setLoadingComplete(true)}
          />
        )}
      </AnimatePresence>
      <GlobalBackground />
      <CustomCursor />
      <LenisManager />
      <Navbar />
      {loadingComplete && <SectionNav />}
      {loadingComplete && <SoundToggle />}
      <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
        <AnimatedRoutes />
      </Suspense>
    </>
  )
}

/* ─── Root ───────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter>
      <LoaderProvider>
        <AudioProvider>
          <CursorProvider>
            <AppShell />
          </CursorProvider>
        </AudioProvider>
      </LoaderProvider>
    </BrowserRouter>
  )
}
