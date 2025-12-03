import axiosInstance from './axiosInstance'

export const transactionApi = {
  create: (data) => axiosInstance.post('/transactions', data),
  getById: (id) => axiosInstance.get(`/transactions/${id}`),
  getUserTransactions: () => axiosInstance.get('/transactions/user'),
  complete: (id) => axiosInstance.put(`/transactions/${id}/complete`),
  cancel: (id) => axiosInstance.put(`/transactions/${id}/cancel`),
  
  // Auction endpoints
  placeBid: (listingId, amount) => axiosInstance.post(`/auctions/${listingId}/bid`, { amount }),
  getAuctionHistory: (listingId) => axiosInstance.get(`/auctions/${listingId}/history`),
}