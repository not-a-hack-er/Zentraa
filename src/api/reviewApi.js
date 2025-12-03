import axiosInstance from './axiosInstance'

export const reviewApi = {
  create: (data) => axiosInstance.post('/reviews', data),
  getByListing: (listingId) => axiosInstance.get(`/reviews/listing/${listingId}`),
  getByUser: (userId) => axiosInstance.get(`/reviews/user/${userId}`),
  update: (id, data) => axiosInstance.put(`/reviews/${id}`, data),
  delete: (id) => axiosInstance.delete(`/reviews/${id}`),
}