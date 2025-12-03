import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const ListingCard = ({ listing }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const getConditionColor = (condition) => {
    const colors = {
      'New': 'bg-green-500',
      'Like New': 'bg-blue-500',
      'Good': 'bg-yellow-500',
      'Fair': 'bg-orange-500',
      'Poor': 'bg-red-500',
    }
    return colors[condition] || 'bg-gray-500'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-dark-200 rounded-xl overflow-hidden border border-gray-700 hover:border-neon-blue/50 transition-all duration-300 group"
    >
      <Link to={`/listing/${listing.id}`}>
        {/* Image */}
        <div className="relative overflow-hidden bg-dark-300">
          <img
            src={listing.image || '/api/placeholder/300/200'}
            alt={listing.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${getConditionColor(listing.condition)}`}>
              {listing.condition}
            </span>
          </div>
          {listing.isAuction && (
            <div className="absolute top-3 right-3">
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-neon-pink to-neon-purple text-white">
                Auction
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-semibold text-white mb-2 line-clamp-2 group-hover:text-neon-blue transition-colors">
            {listing.title}
          </h3>
          <p className="text-gray-400 text-sm mb-3 line-clamp-2">
            {listing.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-neon-green">
                {formatPrice(listing.price)}
              </p>
              {listing.isAuction && (
                <p className="text-xs text-gray-400">
                  Current bid
                </p>
              )}
            </div>
            
            <div className="text-right">
              <p className="text-sm text-gray-400">
                {listing.category}
              </p>
              <div className="flex items-center space-x-1 text-xs text-gray-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4.42 0-8 3.58-8 8h16c0-4.42-3.58-8-8-8z"/>
                </svg>
                <span>{listing.seller?.username || 'Unknown'}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default ListingCard