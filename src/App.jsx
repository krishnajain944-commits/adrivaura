import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

import Navbar       from './components/Navbar'
import Footer       from './components/Footer'
import StarField    from './components/StarField'
import CustomCursor from './components/CustomCursor'

import HomePage      from './pages/HomePage'
import ServicesPage  from './pages/ServicesPage'
import AboutPage     from './pages/AboutPage'
import PortfolioPage from './pages/PortfolioPage'
import ReviewsPage   from './pages/ReviewsPage'
import ContactPage   from './pages/ContactPage'

const pageVariants = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -18, transition: { duration: 0.3 } },
}

function AnimatedRoutes({ darkMode }) {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/"          element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><HomePage      darkMode={darkMode} /></motion.div>} />
        <Route path="/services"  element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><ServicesPage  /></motion.div>} />
        <Route path="/about"     element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><AboutPage     /></motion.div>} />
        <Route path="/portfolio" element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><PortfolioPage /></motion.div>} />
        <Route path="/reviews"   element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><ReviewsPage   /></motion.div>} />
        <Route path="/contact"   element={<motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"><ContactPage   /></motion.div>} />
      </Routes>
    </AnimatePresence>
  )
}

function AppContent() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.body.classList.toggle('light-mode', !darkMode)
  }, [darkMode])

  return (
    <div style={{
      background: darkMode
        ? 'linear-gradient(180deg, #05070D 0%, #0B0F1A 40%, #080B14 70%, #05070D 100%)'
        : 'linear-gradient(180deg, #F3EEFF 0%, #EAE0FF 40%, #EDE6FF 70%, #F3EEFF 100%)',
      minHeight: '100vh',
      transition: 'background 0.5s ease',
    }}>
      <StarField darkMode={darkMode} />
      <CustomCursor />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      <main style={{ position: 'relative', zIndex: 1 }}>
        <AnimatedRoutes darkMode={darkMode} />
      </main>

      <Footer darkMode={darkMode} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}
