import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Toast = ({ message, type = 'info', onClose, isVisible }) => {
  const typeStyles = {
    success: 'bg-green-500 border-green-400',
    error: 'bg-red-500 border-red-400',
    warning: 'bg-yellow-500 border-yellow-400',
    info: 'bg-blue-500 border-blue-400'
  }

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.8 }}
          className={`fixed top-4 right-4 z-50 p-4 rounded-lg border shadow-lg ${typeStyles[type]} text-white max-w-sm`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-lg">{icons[type]}</span>
            <p className="flex-1 font-medium">{message}</p>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast