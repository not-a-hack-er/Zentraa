import React from 'react'

const ListingApproval = () => {
  const pendingListings = [
    {
      id: 1,
      title: "Rare Minecraft Account",
      seller: "BlockMaster",
      price: 150,
      category: "Accounts",
      submitted: "2024-01-20"
    },
    {
      id: 2,
      title: "PS5 Digital Edition",
      seller: "ConsoleKing",
      price: 450,
      category: "Hardware",
      submitted: "2024-01-19"
    }
  ]

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700">
        <h1 className="text-3xl font-orbitron font-bold text-white mb-6">
          Listing Approvals
        </h1>
        
        <div className="space-y-4">
          {pendingListings.map(listing => (
            <div key={listing.id} className="bg-dark-300 p-4 rounded-lg border border-gray-600">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white font-semibold">{listing.title}</h3>
                  <div className="text-gray-400 text-sm mt-1">
                    by {listing.seller} • {listing.category} • ${listing.price}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors">
                    Approve
                  </button>
                  <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors">
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ListingApproval