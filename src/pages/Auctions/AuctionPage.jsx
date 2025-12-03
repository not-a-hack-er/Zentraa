import React from 'react'
import { useParams } from 'react-router-dom'

const AuctionPage = () => {
  const { id } = useParams()

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Live Auction #{id}
        </h1>
        <p className="text-gray-400">
          Live auction interface with real-time bidding would be implemented here.
        </p>
      </div>
    </div>
  )
}

export default AuctionPage