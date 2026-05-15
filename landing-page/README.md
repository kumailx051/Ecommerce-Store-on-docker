# Modern 3D Landing Page with Three.js & Framer Motion

A stunning, modern landing page featuring interactive 3D graphics powered by Three.js and smooth scroll animations using Framer Motion.

## ✨ Features

- **Interactive 3D Scene**: Beautiful animated 3D objects that respond to scroll position
- **Smooth Scrolling**: Implemented with Lenis for buttery-smooth scroll experience
- **Scroll-Based Animations**: 3D objects rotate, scale, and change colors as you scroll
- **Framer Motion Integration**: Elegant entrance animations for content sections
- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Glass morphism effects, gradient accents, and clean typography
- **Progress Indicator**: Visual scroll progress bar at the top

## 🎨 Tech Stack

- **React** - UI Framework
- **Three.js** - 3D Graphics Library
- **@react-three/fiber** - React Renderer for Three.js
- **@react-three/drei** - Useful helpers for React Three Fiber
- **Framer Motion** - Animation Library
- **Lenis** - Smooth Scrolling
- **Vite** - Build Tool

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
# Navigate to the project directory
cd landing-page

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
landing-page/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── Scene.jsx      # 3D scene with animated objects
│   │   └── Content.jsx    # Scrollable content sections
│   ├── data/
│   │   └── mockData.js    # Mock content and animation variants
│   ├── App.jsx            # Main application component
│   ├── App.css            # Application styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

## 🎯 Key Features Explained

### 3D Scene Components

1. **Central Sphere**: A distorted sphere that changes color based on scroll position
2. **Orbiting Objects**: Box, Torus, and Octahedron that orbit around the center
3. **Ring System**: Multiple rings creating a planetary effect
4. **Particle Field**: 200 floating particles in the background

### Scroll Interactions

- **Rotation**: The entire 3D scene rotates as you scroll
- **Scale**: Objects pulse and scale based on scroll progress
- **Color Change**: Central sphere transitions from indigo to purple
- **Individual Animations**: Each object has its own rotation animation

### Content Sections

Five unique sections with:
- Animated titles and descriptions
- Feature lists with colored dots
- Glass-morphism cards with hover effects
- Alternating left/right layouts

## 🎨 Customization

### Changing Colors

Edit the `mockData.js` file to change section colors:

```javascript
{
  id: 1,
  title: "Your Title",
  color: "#your-color-here" // Change this hex value
}
```

### Adjusting 3D Objects

Modify `Scene.jsx` to:
- Change object positions
- Adjust animation speeds
- Add new geometric shapes
- Modify material properties

### Modifying Animations

Update animation variants in `mockData.js`:

```javascript
export const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
}
```

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Note: WebGL support required for 3D features.

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

Created with ❤️ using React, Three.js, and Framer Motion
