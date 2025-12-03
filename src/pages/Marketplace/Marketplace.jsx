import React, { useEffect } from 'react'
import { useListing } from '../../context/ListingContext'
import ListingGrid from '../../components/Listing/ListingGrid'
import ListingFilter from '../../components/Listing/ListingFilter'

const Marketplace = () => {
  const { filteredListings, loading, fetchListings, fetchCategories } = useListing()

  useEffect(() => {
    fetchListings()
    fetchCategories()
  }, [])

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-orbitron font-bold text-white mb-4">
          Gaming Marketplace
        </h1>
        <p className="text-xl text-gray-300">
          Discover rare items, digital assets, and gaming collectibles
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <div className="lg:w-80 flex-shrink-0">
          <ListingFilter />
        </div>

        {/* Listings Grid */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-white">
              {filteredListings.length} Listings Found
            </h2>
          </div>

          <ListingGrid
            listings={filteredListings}
            loading={loading}
            emptyMessage="No listings match your filters"
          />
        </div>
      </div>
    </div>
  )
}

export default Marketplace