import React, { createContext, useState, useContext } from 'react'
import { listingApi } from '../api/listingApi'

const ListingContext = createContext()

export const useListing = () => {
  const context = useContext(ListingContext)
  if (!context) {
    throw new Error('useListing must be used within a ListingProvider')
  }
  return context
}

export const ListingProvider = ({ children }) => {
  const [listings, setListings] = useState([])
  const [filteredListings, setFilteredListings] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    category: '',
    priceMin: '',
    priceMax: '',
    condition: '',
    search: '',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  })

  const fetchListings = async (params = {}) => {
    setLoading(true)
    try {
      const response = await listingApi.getAll(params)
      setListings(response.data)
      setFilteredListings(response.data)
    } catch (error) {
      console.error('Error fetching listings:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await listingApi.getCategories()
      setCategories(response.data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const searchListings = async (query) => {
    setLoading(true)
    try {
      const response = await listingApi.search(query)
      setFilteredListings(response.data)
    } catch (error) {
      console.error('Error searching listings:', error)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = (newFilters) => {
    setFilters(newFilters)

    let filtered = [...listings]

    // Apply category filter
    if (newFilters.category) {
      filtered = filtered.filter(listing => listing.category === newFilters.category)
    }

    // Apply price filters
    if (newFilters.priceMin) {
      filtered = filtered.filter(listing => listing.price >= parseFloat(newFilters.priceMin))
    }
    if (newFilters.priceMax) {
      filtered = filtered.filter(listing => listing.price <= parseFloat(newFilters.priceMax))
    }

    // Apply condition filter
    if (newFilters.condition) {
      filtered = filtered.filter(listing => listing.condition === newFilters.condition)
    }

    // Apply search filter
    if (newFilters.search) {
      const searchTerm = newFilters.search.toLowerCase()
      filtered = filtered.filter(listing =>
        listing.title.toLowerCase().includes(searchTerm) ||
        listing.description.toLowerCase().includes(searchTerm)
      )
    }

    // Apply sorting
    filtered.sort((a, b) => {
      if (newFilters.sortOrder === 'asc') {
        return a[newFilters.sortBy] > b[newFilters.sortBy] ? 1 : -1
      } else {
        return a[newFilters.sortBy] < b[newFilters.sortBy] ? 1 : -1
      }
    })

    setFilteredListings(filtered)
  }

  const createListing = async (listingData) => {
    try {
      const response = await listingApi.create(listingData)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Create listing error:', error)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Failed to create listing'
      }
    }
  }

  const updateListing = async (id, listingData) => {
    try {
      const response = await listingApi.update(id, listingData)
      return { success: true, data: response.data }
    } catch (error) {
      console.error('Update listing error:', error)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Failed to update listing'
      }
    }
  }

  const deleteListing = async (id) => {
    try {
      await listingApi.delete(id)
      return { success: true }
    } catch (error) {
      console.error('Delete listing error:', error)
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Failed to delete listing'
      }
    }
  }

  const value = {
    listings,
    filteredListings,
    categories,
    loading,
    filters,
    fetchListings,
    fetchCategories,
    searchListings,
    applyFilters,
    createListing,
    updateListing,
    deleteListing,
  }

  return (
    <ListingContext.Provider value={value}>
      {children}
    </ListingContext.Provider>
  )
}