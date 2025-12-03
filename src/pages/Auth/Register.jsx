import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import RegisterForm from '../../components/Auth/RegisterForm'
import { motion } from 'framer-motion'

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRegister = async (data) => {
    setLoading(true)
    setError('')
    
    const result = await register(data)
    
    if (result.success) {
      navigate('/profile')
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
            Create your account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-400">
            Or{' '}
            <Link
              to="/login"
              className="font-medium text-neon-blue hover:text-neon-purple transition-colors"
            >
              sign in to existing account
            </Link>
          </p>
        </div>

        <div className="bg-dark-200 py-8 px-6 rounded-xl border border-gray-700 shadow-2xl">
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500 rounded-lg text-red-500 text-sm">
              {error}
            </div>
          )}
          
          <RegisterForm onSubmit={handleRegister} loading={loading} />
        </div>
      </motion.div>
    </div>
  )
}

export default Register