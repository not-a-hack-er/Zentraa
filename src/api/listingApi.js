import mockListingService from './mockListingService'

// Using mock listing service for frontend-only operation
// To switch to real backend, replace mockListingService with axiosInstance calls

export const listingApi = {
  getAll: (params = {}) => mockListingService.getAll(params),
  getById: (id) => mockListingService.getById(id),
  create: (data) => mockListingService.create(data),
  update: (id, data) => mockListingService.update(id, data),
  delete: (id) => mockListingService.delete(id),
  getUserListings: () => mockListingService.getUserListings(),
  search: (query) => mockListingService.search(query),
  getCategories: () => mockListingService.getCategories(),

  // Admin endpoints
  getPending: () => mockListingService.getPending(),
  approve: (id) => mockListingService.approve(id),
  reject: (id, reason) => mockListingService.reject(id, reason),
}