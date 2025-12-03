import React from 'react'
import ListingCard from './ListingCard'
import Loader from '../UI/Loader'

const ListingGrid = ({ listings, loading, emptyMessage = "No listings found" }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader size="lg" />
      </div>
    )
  }

  if (!listings || listings.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-4">
          {emptyMessage}
        </div>
        <p className="text-gray-500">
          Try adjusting your search filters or create a new listing.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
}

export default ListingGrid