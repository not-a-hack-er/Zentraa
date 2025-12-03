import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { listingApi } from '../../api/listingApi'
import ListingGrid from '../../components/Listing/ListingGrid'
import Button from '../../components/UI/Button'
import ConfirmationModal from '../../components/UI/ConfirmationModal'

const Listings = () => {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, listing: null })

  useEffect(() => {
    fetchUserListings()
  }, [])

  const fetchUserListings = async () => {
    try {
      const response = await listingApi.getUserListings()
      setListings(response.data)
    } catch (error) {
      console.error('Error fetching user listings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!deleteModal.listing) return

    try {
      await listingApi.delete(deleteModal.listing.id)
      setListings(listings.filter(l => l.id !== deleteModal.listing.id))
      setDeleteModal({ isOpen: false, listing: null })
    } catch (error) {
      console.error('Error deleting listing:', error)
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-white">
            My Listings
          </h1>
          <p className="text-gray-300 mt-2">
            Manage your gaming items and track their performance
          </p>
        </div>
        
        <Link to="/create-listing">
          <Button>
            Create New Listing
          </Button>
        </Link>
      </div>

      {listings.length === 0 && !loading ? (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-4">
            You haven't created any listings yet
          </div>
          <Link to="/create-listing">
            <Button>
              Create Your First Listing
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {listings.map(listing => (
            <div key={listing.id} className="bg-dark-200 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={listing.image || '/api/placeholder/100/100'}
                    alt={listing.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="text-white font-semibold">{listing.title}</h3>
                    <p className="text-gray-400 text-sm">{listing.category}</p>
                    <p className="text-neon-green font-semibold">${listing.price}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    listing.status === 'active' 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-500 text-white'
                  }`}>
                    {listing.status}
                  </span>
                  
                  <Link
                    to={`/edit-listing/${listing.id}`}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Edit
                  </Link>
                  
                  <button
                    onClick={() => setDeleteModal({ isOpen: true, listing })}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, listing: null })}
        onConfirm={handleDelete}
        title="Delete Listing"
        message="Are you sure you want to delete this listing? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </div>
  )
}

export default Listings