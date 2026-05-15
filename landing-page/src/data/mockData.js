import { motion } from 'framer-motion'

// Mock data for sections
export const sectionsData = [
  {
    id: 1,
    title: "Welcome to the Future",
    subtitle: "Experience next-generation web design",
    description: "Dive into a world where creativity meets technology. Our platform brings your vision to life with stunning 3D visuals and seamless interactions.",
    features: ["Immersive 3D Graphics", "Smooth Animations", "Modern Design"],
    color: "#6366f1"
  },
  {
    id: 2,
    title: "Innovative Solutions",
    subtitle: "Built for modern businesses",
    description: "Leverage cutting-edge technology to transform your digital presence. We combine performance with beauty to create unforgettable experiences.",
    features: ["High Performance", "Scalable Architecture", "Cross-Platform"],
    color: "#8b5cf6"
  },
  {
    id: 3,
    title: "Creative Excellence",
    subtitle: "Where art meets code",
    description: "Our team of designers and developers work together to craft pixel-perfect experiences that captivate and convert.",
    features: ["Award-Winning Design", "User-Centric", "Brand Focused"],
    color: "#06b6d4"
  },
  {
    id: 4,
    title: "Global Reach",
    subtitle: "Connect with audiences worldwide",
    description: "Expand your horizons with solutions designed for global scale. Reach customers anywhere, anytime, on any device.",
    features: ["Worldwide CDN", "Multi-Language", "24/7 Support"],
    color: "#ec4899"
  },
  {
    id: 5,
    title: "Get Started Today",
    subtitle: "Ready to transform your digital presence?",
    description: "Join thousands of satisfied clients who have elevated their brand with our innovative solutions. Let's build something amazing together.",
    features: ["Free Consultation", "Quick Onboarding", "Flexible Pricing"],
    color: "#f59e0b"
  }
]

// Animation variants for framer motion
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}
