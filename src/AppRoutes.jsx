import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import Profile from './pages/Profile/Profile'
import Marketplace from './pages/Marketplace/Marketplace'
import CreateListing from './pages/Listing/CreateListing'
import ListingDetails from './pages/Listing/ListingDetails'
import EditListing from './pages/Listing/EditListing'
import Checkout from './pages/Transactions/Checkout'
import Orders from './pages/Transactions/Orders'
import AuctionPage from './pages/Auctions/AuctionPage'
import LiveAuction from './pages/Auctions/LiveAuction'
import AdminDashboard from './pages/Admin/AdminDashboard'
import ListingApproval from './pages/Admin/ListingApproval'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/marketplace" element={<Marketplace />} />
      <Route path="/listing/:id" element={<ListingDetails />} />
      <Route path="/auction/:id" element={<AuctionPage />} />
      
      {/* Protected Routes */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile />
        </ProtectedRoute>
      } />
      <Route path="/create-listing" element={
        <ProtectedRoute>
          <CreateListing />
        </ProtectedRoute>
      } />
      <Route path="/edit-listing/:id" element={
        <ProtectedRoute>
          <EditListing />
        </ProtectedRoute>
      } />
      <Route path="/checkout/:id" element={
        <ProtectedRoute>
          <Checkout />
        </ProtectedRoute>
      } />
      <Route path="/orders" element={
        <ProtectedRoute>
          <Orders />
        </ProtectedRoute>
      } />
      <Route path="/live-auction/:id" element={
        <ProtectedRoute>
          <LiveAuction />
        </ProtectedRoute>
      } />
      
      {/* Admin Routes */}
      <Route path="/admin" element={
        <ProtectedRoute requireAdmin={true}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/approvals" element={
        <ProtectedRoute requireAdmin={true}>
          <ListingApproval />
        </ProtectedRoute>
      } />
      
      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRoutes