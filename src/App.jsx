import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ListingProvider } from './context/ListingContext'
import { ToastProvider } from './context/ToastContext'
import AppRoutes from './AppRoutes'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import './styles/index.css'

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ListingProvider>
            <div className="min-h-screen bg-gradient-to-br from-dark-100 via-dark-200 to-dark-300 text-white">
              <Navbar />
              <main>
                <AppRoutes />
              </main>
              <Footer />
            </div>
          </ListingProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  )
}

export default App