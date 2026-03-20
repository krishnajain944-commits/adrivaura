import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CustomCursor from './components/Customcursor'
import Loader from './components/Loader'
import ParticleField from './components/ParticleField'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Blog from './pages/Blog'
import Reviews from './pages/Reviews'
import Contact from './pages/Contact'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [theme, setTheme]     = useState('dark')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light')
    } else {
      document.documentElement.classList.remove('light')
    }
  }, [theme])

  return (
    <div>
      <CustomCursor />
      <ParticleField theme={theme} />
      {loading ? (
        <Loader onComplete={() => setLoading(false)} />
      ) : (
        <Router>
          <ScrollToTop />
          <Navbar theme={theme} setTheme={setTheme} />
          <Routes>
            <Route path="/"         element={<Home theme={theme} />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about"    element={<About />} />
            <Route path="/blog"     element={<Blog />} />
            <Route path="/reviews"  element={<Reviews />} />
            <Route path="/contact"  element={<Contact />} />
          </Routes>
          <Footer />
        </Router>
      )}
    </div>
  )
}