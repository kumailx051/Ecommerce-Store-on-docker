import { useRef, useState } from 'react'
import { useScroll, useTransform, motion } from 'framer-motion'
import { ReactLenis } from '@studio-freight/react-lenis'
import Scene from './components/Scene'
import Content from './components/Content'
import './App.css'

function App() {
  const containerRef = useRef(null)
  
  // Track scroll progress for 3D scene
  const { scrollYProgress } = useScroll()
  const scrollProgress = useTransform(scrollYProgress, [0, 1], [0, 1])
  
  const [scrollValue, setScrollValue] = useState(0)
  
  // Update scroll value for scene
  scrollProgress.onChange((value) => {
    setScrollValue(value)
  })

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <div className="app">
        {/* Fixed 3D Background */}
        <div className="scene-container">
          <Scene scrollProgress={scrollValue} />
        </div>
        
        {/* Scrollable Content */}
        <div ref={containerRef} className="content-wrapper">
          <Content scrollProgress={scrollValue} />
        </div>
        
        {/* Progress Bar */}
        <motion.div 
          className="progress-bar"
          style={{ 
            scaleX: scrollProgress,
            transformOrigin: "left"
          }}
        />
        
        {/* Navigation */}
        <motion.nav 
          className="navbar"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="nav-brand">
            <span className="brand-icon">◆</span>
            <span>NEXUS</span>
          </div>
          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <button className="cta-button">Get Started</button>
        </motion.nav>
      </div>
    </ReactLenis>
  )
}

export default App
