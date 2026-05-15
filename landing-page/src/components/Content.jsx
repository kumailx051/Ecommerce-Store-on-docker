import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { sectionsData, fadeInUp, fadeInLeft, fadeInRight, staggerContainer, scaleIn } from '../data/mockData'

function Section({ data, index, isVisible }) {
  const isEven = index % 2 === 0
  
  return (
    <motion.section
      className="section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      style={{ '--section-color': data.color }}
    >
      <div className={`section-content ${isEven ? 'left' : 'right'}`}>
        <motion.div 
          className="text-content"
          variants={fadeInLeft}
        >
          <motion.span 
            className="section-subtitle"
            variants={fadeInUp}
            style={{ color: data.color }}
          >
            {data.subtitle}
          </motion.span>
          <motion.h2 
            className="section-title"
            variants={fadeInUp}
          >
            {data.title}
          </motion.h2>
          <motion.p 
            className="section-description"
            variants={fadeInUp}
          >
            {data.description}
          </motion.p>
          <motion.div 
            className="features-list"
            variants={staggerContainer}
          >
            {data.features.map((feature, idx) => (
              <motion.div 
                key={idx}
                className="feature-item"
                variants={scaleIn}
              >
                <span className="feature-dot" style={{ backgroundColor: data.color }}></span>
                {feature}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div 
          className="visual-element"
          variants={fadeInRight}
        >
          <div className="glass-card" style={{ borderColor: data.color }}>
            <div className="card-glow" style={{ backgroundColor: data.color }}></div>
            <div className="card-content">
              <div className="card-icon" style={{ color: data.color }}>
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                  <polyline points="2 17 12 22 22 17"></polyline>
                  <polyline points="2 12 12 17 22 12"></polyline>
                </svg>
              </div>
              <h3>{data.title}</h3>
              <p>Innovation meets excellence</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default function Content({ scrollProgress }) {
  const containerRef = useRef(null)
  
  return (
    <div ref={containerRef} className="content-container">
      {sectionsData.map((section, index) => (
        <Section 
          key={section.id} 
          data={section} 
          index={index}
          isVisible={true}
        />
      ))}
      
      {/* Scroll indicator */}
      <motion.div 
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </motion.div>
        <span>Scroll to explore</span>
      </motion.div>
    </div>
  )
}
