import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import Input from '../../components/UI/Input'
import Button from '../../components/UI/Button'

const Profile = () => {
  const { user, updateProfile } = useAuth()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    username: user?.username || '',
    bio: user?.bio || '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const result = await updateProfile(formData)
    
    if (result.success) {
      setMessage('Profile updated successfully!')
    } else {
      setMessage(result.error)
    }
    
    setLoading(false)
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl border border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 p-6 border-b border-gray-700">
          <h1 className="text-3xl font-orbitron font-bold text-white">Profile Settings</h1>
          <p className="text-gray-300 mt-2">Manage your account information and preferences</p>
        </div>

        <div className="p-6">
          {message && (
            <div className={`p-4 rounded-lg mb-6 ${
              message.includes('success') 
                ? 'bg-green-500/10 border border-green-500 text-green-500' 
                : 'bg-red-500/10 border border-red-500 text-red-500'
            }`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />

              <Input
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent transition-all duration-200"
                placeholder="Tell us about yourself..."
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit" loading={loading}>
                Update Profile
              </Button>
            </div>
          </form>

          {/* Stats Section */}
          <div className="mt-12">
            <h2 className="text-2xl font-orbitron font-bold text-white mb-6">Your Stats</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-dark-300 p-6 rounded-lg border border-gray-600">
                <div className="text-2xl font-bold text-neon-green mb-2">12</div>
                <div className="text-gray-400">Listings Created</div>
              </div>
              <div className="bg-dark-300 p-6 rounded-lg border border-gray-600">
                <div className="text-2xl font-bold text-neon-blue mb-2">8</div>
                <div className="text-gray-400">Items Sold</div>
              </div>
              <div className="bg-dark-300 p-6 rounded-lg border border-gray-600">
                <div className="text-2xl font-bold text-neon-purple mb-2">4.8</div>
                <div className="text-gray-400">Seller Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile