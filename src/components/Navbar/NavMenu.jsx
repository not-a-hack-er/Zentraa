import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const NavMenu = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-gray-300 hover:text-white focus:outline-none"
      >
        <div className="w-8 h-8 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="hidden lg:block">{user?.username}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-dark-200 rounded-lg shadow-xl border border-neon-blue/20 py-1 z-50">
          <Link
            to="/profile"
            className="block px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-dark-300 transition-colors"
          >
            Profile
          </Link>
          <Link
            to="/orders"
            className="block px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-dark-300 transition-colors"
          >
            My Orders
          </Link>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="block px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-dark-300 transition-colors"
            >
              Admin Dashboard
            </Link>
          )}
          <hr className="my-1 border-gray-600" />
          <button
            onClick={onLogout}
            className="block w-full text-left px-4 py-2 text-gray-300 hover:text-neon-blue hover:bg-dark-300 transition-colors"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default NavMenu