import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { reviewApi } from '../../api/reviewApi'
import Input from '../../components/UI/Input'
import Button from '../../components/UI/Button'

const Reviews = () => {
  const { listingId } = useParams()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    rating: 5,
    comment: ''
  })

  useEffect(() => {
    fetchReviews()
  }, [listingId])

  const fetchReviews = async () => {
    try {
      const response = await reviewApi.getByListing(listingId)
      setReviews(response.data)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      await reviewApi.create({
        listingId,
        ...formData
      })
      
      setFormData({ rating: 5, comment: '' })
      fetchReviews() // Refresh reviews
    } catch (error) {
      console.error('Error creating review:', error)
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Reviews & Feedback
        </h1>

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="mb-8 p-6 bg-dark-300 rounded-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Leave a Review</h3>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Rating
            </label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map(star => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="text-2xl focus:outline-none"
                >
                  {star <= formData.rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Comment
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows="4"
              className="w-full px-4 py-3 bg-dark-200 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
              placeholder="Share your experience with this item..."
              required
            />
          </div>

          <Button type="submit">
            Submit Review
          </Button>
        </form>

        {/* Reviews List */}
        <div className="space-y-6">
          <h3 className="text-2xl font-semibold text-white mb-4">
            Customer Reviews ({reviews.length})
          </h3>

          {reviews.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No reviews yet. Be the first to review!
            </div>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="bg-dark-300 p-6 rounded-lg border border-gray-600">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-neon-blue to-neon-purple rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {review.user?.username?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{review.user?.username}</h4>
                      <div className="flex items-center space-x-1">
                        {'⭐'.repeat(review.rating)}
                        <span className="text-gray-400 text-sm ml-2">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-300 leading-relaxed">
                  {review.comment}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Reviews