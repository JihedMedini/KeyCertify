import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Documents from './pages/Documents'
import DocumentDetail from './pages/DocumentDetail'
import Login from './pages/Login'
import Register from './pages/Register'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
})

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('token') !== null
  })

  useEffect(() => {
    // Listen for storage changes to update auth state
    const handleStorageChange = () => {
      setIsAuthenticated(localStorage.getItem('token') !== null)
    }

    // Check auth state periodically
    const interval = setInterval(() => {
      const token = localStorage.getItem('token')
      if ((token !== null) !== isAuthenticated) {
        setIsAuthenticated(token !== null)
      }
    }, 100)

    // Listen for custom event when token is set
    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('auth-changed', handleStorageChange)

    return () => {
      clearInterval(interval)
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('auth-changed', handleStorageChange)
    }
  }, [isAuthenticated])

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" replace />} />
          <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" replace />} />
          <Route
            path="/"
            element={isAuthenticated ? <Layout /> : <Navigate to="/login" replace />}
          >
            <Route index element={<Dashboard />} />
            <Route path="upload" element={<Upload />} />
            <Route path="documents" element={<Documents />} />
            <Route path="documents/:id" element={<DocumentDetail />} />
          </Route>
        </Routes>
      </Router>
    </QueryClientProvider>
  )
}

export default App

