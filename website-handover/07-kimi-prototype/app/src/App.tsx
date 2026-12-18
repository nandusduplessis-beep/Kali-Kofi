import { Navigate, Route, Routes, useLocation } from 'react-router'
import Experience from './components/Experience'
import RouteManager from './components/RouteManager'
import Home from './pages/Home'
import Product from './pages/Product'

export default function App() {
  const location = useLocation()

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Experience />
      <RouteManager />
      <div className="route-view" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/phoka-misuku" element={<Product />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  )
}
