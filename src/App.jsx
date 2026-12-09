import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Aarti from './components/Aarti.jsx'
import Events from './components/Events.jsx'
import Gallery from './components/Gallery.jsx'
import Home from './components/Home.jsx'
import Layout from './components/Layout.jsx'
import Login from './components/Login.jsx'
import Social from './components/Social.jsx'
import PermissionsPage from './permissions/PermissionsPage.jsx'
import Sponsors from './components/Sponsors.jsx'
import useAuth from './hooks/useAuth.js'

function ProtectedRoute({ children }) {
  const { authenticated } = useAuth()
  const location = useLocation()

  if (!authenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="aarti" element={<Aarti />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="sponsors" element={<Sponsors />} />
        <Route path="social" element={<Social />} />
        <Route
          path="permissions"
          element={
            <ProtectedRoute>
              <PermissionsPage />
            </ProtectedRoute>
          }
        />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}