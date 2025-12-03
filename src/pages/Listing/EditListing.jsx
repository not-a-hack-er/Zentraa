import React from 'react'
import { useParams } from 'react-router-dom'

const EditListing = () => {
  const { id } = useParams()

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Edit Listing #{id}
        </h1>
        <p className="text-gray-400">
          Edit listing functionality would be implemented here with a form similar to CreateListing.
        </p>
      </div>
    </div>
  )
}

export default EditListing