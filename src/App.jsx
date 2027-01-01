import { Suspense, lazy, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { Modal } from './components/ui/Modal'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const PropertyDetail = lazy(() => import('./pages/PropertyDetail'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-surface px-4">
      <p className="text-sm text-ink-subtle">Loading...</p>
    </div>
  )
}

function AppShell() {
  useSmoothScroll()
  const location = useLocation()
  const reduced = useReducedMotion()

  const [activeCategory, setActiveCategory] = useState(() => location.state?.filter || 'All')
  const [enquiryModal, setEnquiryModal] = useState({ open: false, interest: '' })

  function handleOpenEnquiry(interest = '') {
    setEnquiryModal({ open: true, interest })
  }

  function handleCloseEnquiry() {
    setEnquiryModal({ open: false, interest: '' })
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface text-ink">
      <Header onSelectFilter={setActiveCategory} onOpenEnquiry={handleOpenEnquiry} />

      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${location.pathname}${location.hash}`}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <Home
                      activeCategory={activeCategory}
                      onCategoryChange={setActiveCategory}
                      onOpenEnquiry={handleOpenEnquiry}
                    />
                  }
                />
                <Route path="/about" element={<About onOpenEnquiry={handleOpenEnquiry} />} />
                <Route
                  path="/properties/:slug"
                  element={
                    <PropertyDetail
                      onOpenEnquiry={handleOpenEnquiry}
                      onSelectCategory={setActiveCategory}
                    />
                  }
                />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer onSelectFilter={setActiveCategory} />

      <Modal
        key={enquiryModal.open ? enquiryModal.interest || 'open' : 'closed'}
        isOpen={enquiryModal.open}
        onClose={handleCloseEnquiry}
        defaultInterest={enquiryModal.interest}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
