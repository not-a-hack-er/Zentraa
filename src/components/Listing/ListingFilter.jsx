import React from 'react'
import { useListing } from '../../context/ListingContext'

const ListingFilter = () => {
  const { filters, applyFilters, categories } = useListing()

  const handleFilterChange = (key, value) => {
    applyFilters({
      ...filters,
      [key]: value
    })
  }

  return (
    <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
      <h3 className="text-lg font-semibold text-white mb-4">Filters</h3>

      <div className="space-y-4">
        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Search
          </label>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            placeholder="Search listings..."
            className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={(e) => handleFilterChange('category', e.target.value)}
            className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option
                key={category.id || category.name || category}
                value={category.name || category}
              >
                {category.name || category} {category.count ? `(${category.count})` : ''}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Min Price
            </label>
            <input
              type="number"
              value={filters.priceMin}
              onChange={(e) => handleFilterChange('priceMin', e.target.value)}
              placeholder="Min"
              className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Max Price
            </label>
            <input
              type="number"
              value={filters.priceMax}
              onChange={(e) => handleFilterChange('priceMax', e.target.value)}
              placeholder="Max"
              className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
            />
          </div>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Condition
          </label>
          <select
            value={filters.condition}
            onChange={(e) => handleFilterChange('condition', e.target.value)}
            className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
          >
            <option value="">Any Condition</option>
            <option value="New">New</option>
            <option value="Like New">Like New</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
            <option value="Poor">Poor</option>
          </select>
        </div>

        {/* Sort */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            className="w-full px-3 py-2 bg-dark-300 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-neon-blue focus:border-transparent"
          >
            <option value="createdAt">Date Created</option>
            <option value="price">Price</option>
            <option value="title">Title</option>
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => applyFilters({
            category: '',
            priceMin: '',
            priceMax: '',
            condition: '',
            search: '',
            sortBy: 'createdAt',
            sortOrder: 'desc'
          })}
          className="w-full bg-dark-300 text-gray-300 py-2 px-4 rounded-lg border border-gray-600 hover:border-neon-blue hover:text-neon-blue transition-colors"
        >
          Clear Filters
        </button>
      </div>
    </div>
  )
}

export default ListingFilter