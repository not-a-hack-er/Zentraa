import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../../components/UI/Button'

const ListingDetails = () => {
  const { id } = useParams()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockListing = {
      id: id,
      title: "Cyberpunk 2077 Collector's Edition",
      description: "Brand new, sealed Cyberpunk 2077 Collector's Edition for PlayStation 5. Includes all original contents: game disc, statue, art book, and more. Limited edition, highly sought after by collectors.",
      price: 299.99,
      originalPrice: 399.99,
      category: "Console Games",
      condition: "New",
      isAuction: false,
      seller: {
        username: "GameMaster42",
        rating: 4.8,
        sales: 127
      },
      images: [
        "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=500",
        "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500",
        "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500"
      ],
      specifications: {
        platform: "PlayStation 5",
        region: "North America",
        releaseDate: "2020-12-10",
        edition: "Collector's Edition"
      },
      createdAt: "2024-01-15"
    }
    
    setListing(mockListing)
    setLoading(false)
  }, [id])

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (!listing) {
    return <div className="min-h-screen flex items-center justify-center">Listing not found</div>
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <div className="bg-dark-200 rounded-xl p-4 border border-gray-700 mb-4">
            <img
              src={listing.images[selectedImage]}
              alt={listing.title}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          
          <div className="flex space-x-2 overflow-x-auto">
            {listing.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden ${
                  selectedImage === index ? 'border-neon-blue' : 'border-gray-600'
                }`}
              >
                <img
                  src={image}
                  alt={`${listing.title} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
            <h1 className="text-3xl font-bold text-white mb-2">{listing.title}</h1>
            
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-green-500 text-white px-2 py-1 rounded text-sm font-semibold">
                {listing.condition}
              </span>
              <span className="text-gray-400">{listing.category}</span>
            </div>

            <div className="mb-6">
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-4xl font-bold text-neon-green">
                  {formatPrice(listing.price)}
                </span>
                {listing.originalPrice && (
                  <span className="text-lg text-gray-400 line-through">
                    {formatPrice(listing.originalPrice)}
                  </span>
                )}
              </div>
              {listing.isAuction && (
                <p className="text-sm text-gray-400">Current bid - Auction ends in 2 days</p>
              )}
            </div>

            <p className="text-gray-300 mb-6 leading-relaxed">
              {listing.description}
            </p>

            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-400">Platform:</span>
                  <span className="text-white ml-2">{listing.specifications.platform}</span>
                </div>
                <div>
                  <span className="text-gray-400">Region:</span>
                  <span className="text-white ml-2">{listing.specifications.region}</span>
                </div>
                <div>
                  <span className="text-gray-400">Edition:</span>
                  <span className="text-white ml-2">{listing.specifications.edition}</span>
                </div>
                <div>
                  <span className="text-gray-400">Release Date:</span>
                  <span className="text-white ml-2">{listing.specifications.releaseDate}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button className="w-full" size="lg">
                Buy Now
              </Button>
              {listing.isAuction && (
                <Button variant="secondary" className="w-full" size="lg">
                  Place Bid
                </Button>
              )}
              <Button variant="ghost" className="w-full">
                Add to Watchlist
              </Button>
            </div>
          </div>

          {/* Seller Info */}
          <div className="bg-dark-200 rounded-xl p-6 border border-gray-700 mt-6">
            <h3 className="text-xl font-semibold text-white mb-4">Seller Information</h3>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                <span className="text-white font-bold">
                  {listing.seller.username.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h4 className="text-white font-semibold">{listing.seller.username}</h4>
                <div className="flex items-center space-x-2 text-sm text-gray-400">
                  <span>⭐ {listing.seller.rating}</span>
                  <span>•</span>
                  <span>{listing.seller.sales} sales</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex space-x-2">
              <Button variant="secondary" size="sm">
                Contact Seller
              </Button>
              <Button variant="ghost" size="sm">
                View Profile
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListingDetails