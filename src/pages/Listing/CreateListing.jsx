import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useListing } from '../../context/ListingContext'
import Input from '../../components/UI/Input'
import Button from '../../components/UI/Button'
import ImageUpload from '../../components/UI/ImageUpload'
import toast from 'react-hot-toast'

const CreateListing = () => {
  const { createListing } = useListing()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    condition: 'Good',
    isAuction: false,
    auctionEnd: '',
    images: []
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate images
    if (formData.images.length === 0) {
      toast.error('Please upload at least one image')
      return
    }

    setLoading(true)

    try {
      console.log('Creating listing with data:', formData)
      const result = await createListing(formData)
      console.log('Create listing result:', result)

      if (result.success) {
        toast.success('Listing created successfully! 🎉')
        navigate('/marketplace')
      } else {
        console.error('Listing creation failed:', result.error)
        toast.error(result.error || 'Failed to create listing')
      }
    } catch (error) {
      console.error('Exception creating listing:', error)
      toast.error('An unexpected error occurred. Please check console.')
    } finally {
      setLoading(false)
    }
  }

  const categories = [
    'PC Games',
    'Console Games',
    'Digital Items',
    'In-Game Currency',
    'Accounts',
    'Collectibles',
    'Hardware',
    'Other'
  ]

  const conditions = [
    'New',
    'Like New',
    'Good',
    'Fair',
    'Poor'
  ]

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 p-6 border-b border-gray-700">
          <h1 className="text-3xl font-orbitron font-bold text-white">Create New Listing</h1>
          <p className="text-gray-300 mt-2">Sell your gaming items to millions of users worldwide</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Information */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Item Information</h2>
            <div className="space-y-4">
              <Input
                label="Item Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g., Cyberpunk 2077 Collector's Edition"
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all duration-200"
                  placeholder="Describe your item in detail..."
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-300 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Condition
                  </label>
                  <select
                    name="condition"
                    value={formData.condition}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-300 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
                    required
                  >
                    {conditions.map(condition => (
                      <option key={condition} value={condition}>{condition}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Pricing & Sale Type</h2>
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <input
                  type="checkbox"
                  name="isAuction"
                  checked={formData.isAuction}
                  onChange={handleChange}
                  className="rounded border-gray-600 bg-dark-300 text-neon-blue focus:ring-neon-blue"
                />
                <label className="text-gray-300">Sell as auction</label>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label={formData.isAuction ? "Starting Price" : "Price"}
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  required
                />

                {formData.isAuction && (
                  <Input
                    label="Auction End Date"
                    type="datetime-local"
                    name="auctionEnd"
                    value={formData.auctionEnd}
                    onChange={handleChange}
                    required
                  />
                )}
              </div>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Item Images</h2>
            <ImageUpload
              images={formData.images}
              onChange={(images) => setFormData({ ...formData, images })}
              maxImages={5}
              maxSize={5}
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end space-x-4 pt-6 border-t border-gray-700">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/marketplace')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={loading}
            >
              Create Listing
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateListing