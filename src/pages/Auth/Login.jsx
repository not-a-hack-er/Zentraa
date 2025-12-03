import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import LoginForm from '../../components/Auth/LoginForm'
import { motion } from 'framer-motion'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (data) => {
    setLoading(true)
    setError('')
    
    const result = await login(data)
    
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error)
    }
    
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full space-y-8"
      >
        <div>
          <div className="flex justify-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-orbitron font-bold text-xl">Z</span>
              </div>
            </Link>
          </div>
          <h2 className="mt-6 text-center text-3xl font-orbitron font-bold text-white">
            Sign in to your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Or{' '}
            <Link
              to="/register"
              className="font-medium text-neon-blue hover:text-neon-purple transition-colors"
            >
              create a new account
            </Link>
          </p>
        </div>

        <div className="bg-dark-200 py-8 px-6 rounded-xl border border-gray-700 shadow-2xl">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
              {error}
            </div>
          )}
          
          <LoginForm onSubmit={handleLogin} loading={loading} />

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-dark-200 text-gray-400">
                  Demo Credentials
                </span>
              </div>
            </div>
            
            <div className="mt-4 text-center text-xs text-gray-500">
              <p>Email: demo@zentraa.com</p>
              <p>Password: demo123</p>
            </div>

            {/* ⭐ Continue as Guest Button */}
            <button
              onClick={() => navigate('/')}
              className="mt-6 w-full py-3 rounded-lg bg-gradient-to-r from-gray-700 to-gray-800 
                         text-gray-200 font-medium hover:from-gray-600 hover:to-gray-700 
                         transition-all border border-gray-600"
            >
              Continue as Guest
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
