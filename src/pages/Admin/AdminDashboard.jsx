import React from 'react'
import { Link } from 'react-router-dom'

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Listings', value: '1,234', change: '+12%' },
    { label: 'Pending Approvals', value: '23', change: '-5%' },
    { label: 'Total Users', value: '8,456', change: '+8%' },
    { label: 'Revenue', value: '$45,678', change: '+15%' },
  ]

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-orbitron font-bold text-white mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-300">
          Manage your marketplace and monitor performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-dark-200 p-6 rounded-xl border border-gray-700">
            <div className="text-2xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-gray-400 text-sm">{stat.label}</div>
            <div className={`text-xs mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-dark-200 rounded-xl p-6 border border-gray-700 mb-8">
        <h2 className="text-2xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/admin/approvals"
            className="bg-dark-300 p-4 rounded-lg border border-gray-600 hover:border-neon-blue transition-colors group"
          >
            <div className="text-neon-blue text-lg font-semibold mb-2 group-hover:text-neon-purple transition-colors">
              Listing Approvals
            </div>
            <div className="text-gray-400 text-sm">
              Review and approve pending listings
            </div>
          </Link>
          
          <div className="bg-dark-300 p-4 rounded-lg border border-gray-600 hover:border-neon-blue transition-colors group cursor-pointer">
            <div className="text-neon-blue text-lg font-semibold mb-2 group-hover:text-neon-purple transition-colors">
              User Management
            </div>
            <div className="text-gray-400 text-sm">
              Manage users and permissions
            </div>
          </div>
          
          <div className="bg-dark-300 p-4 rounded-lg border border-gray-600 hover:border-neon-blue transition-colors group cursor-pointer">
            <div className="text-neon-blue text-lg font-semibold mb-2 group-hover:text-neon-purple transition-colors">
              Analytics
            </div>
            <div className="text-gray-400 text-sm">
              View platform analytics and reports
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard