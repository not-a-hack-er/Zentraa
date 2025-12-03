import React from 'react'
import { useParams } from 'react-router-dom'

const Checkout = () => {
  const { id } = useParams()

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Secure Checkout
        </h1>
        <p className="text-gray-400">
          Checkout page for transaction #{id} with payment processing would be implemented here.
        </p>
      </div>
    </div>
  )
}

export default Checkout