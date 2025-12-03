import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import NavMenu from './NavMenu'
import logo from '../../assets/images/logo.png'

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-dark-100/95 backdrop-blur-md border-b border-gaming-cyan/30 sticky top-0 z-50 shadow-lg shadow-gaming-cyan/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src={logo}
              alt="Zentraa Logo"
              className="w-12 h-12 object-contain transition-all duration-300 group-hover:drop-shadow-[0_0_15px_rgba(0,255,255,0.8)] group-hover:scale-110"
            />
            <span className="text-white font-orbitron text-xl font-bold group-hover:text-gaming-cyan transition-all duration-300 group-hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]">
              ZENTRAA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/marketplace"
              className="text-gray-300 hover:text-gaming-cyan transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]"
            >
              Marketplace
            </Link>
            <Link
              to="/auction/1"
              className="text-gray-300 hover:text-gaming-cyan transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]"
            >
              Auctions
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/create-listing"
                  className="bg-gradient-to-r from-gaming-cyan to-gaming-purple text-white px-4 py-2 rounded-lg font-medium hover:shadow-neon-cyan transition-all duration-300 hover:scale-105"
                >
                  Sell Item
                </Link>
                <NavMenu user={user} onLogout={handleLogout} />
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-gaming-cyan transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-gradient-to-r from-gaming-cyan to-gaming-purple text-white px-4 py-2 rounded-lg font-medium hover:shadow-neon-cyan transition-all duration-300 hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-dark-200 border-t border-gaming-cyan/30">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/marketplace"
              className="block px-3 py-2 text-gray-300 hover:text-gaming-cyan transition-all duration-300"
            >
              Marketplace
            </Link>
            <Link
              to="/auction/1"
              className="block px-3 py-2 text-gray-300 hover:text-neon-blue transition-colors"
            >
              Auctions
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  to="/create-listing"
                  className="block px-3 py-2 text-gray-300 hover:text-neon-blue transition-colors"
                >
                  Sell Item
                </Link>
                <Link
                  to="/profile"
                  className="block px-3 py-2 text-gray-300 hover:text-neon-blue transition-colors"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-gaming-cyan transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block px-3 py-2 text-gray-300 hover:text-neon-blue transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block px-3 py-2 text-gray-300 hover:text-neon-blue transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar