import React from 'react'
import { useParams } from 'react-router-dom'

const LiveAuction = () => {
  const { id } = useParams()

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Live Auction Room #{id}
        </h1>
        <p className="text-gray-400">
          Real-time auction room with video streaming and live chat would be implemented here.
        </p>
      </div>
    </div>
  )
}

export default LiveAuction