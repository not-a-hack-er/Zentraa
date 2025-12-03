import React from 'react'

const ListingSkeleton = ({ count = 1 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-dark-200 rounded-xl border border-gray-700 overflow-hidden animate-pulse"
        >
          {/* Image skeleton */}
          <div className="w-full h-48 bg-dark-300" />
          
          {/* Content skeleton */}
          <div className="p-4">
            <div className="h-4 bg-dark-300 rounded mb-2" />
            <div className="h-3 bg-dark-300 rounded mb-3 w-3/4" />
            
            <div className="h-3 bg-dark-300 rounded mb-2" />
            <div className="h-3 bg-dark-300 rounded mb-4 w-1/2" />
            
            <div className="flex justify-between items-center">
              <div className="h-6 bg-dark-300 rounded w-20" />
              <div className="h-4 bg-dark-300 rounded w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ListingSkeleton