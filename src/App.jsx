import Nav from './components/Nav.jsx'
import PageTransition from './components/PageTransition.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Projects from './pages/Projects.jsx'
import { Routes, Route } from 'react-router-dom'
import TextMotionDemo from './pages/TextMotionDemo.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <PageTransition>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/motion" element={<TextMotionDemo />} />
          <Route path="*" element={<h1>404 – Not found</h1>} />
        </Routes>
      </PageTransition>
    </>
  )
}
