import mockAuthService from './mockAuthService'

// Using mock authentication service for frontend-only operation
// To switch to real backend, replace mockAuthService with axiosInstance calls

export const authApi = {
  login: (credentials) => mockAuthService.login(credentials),
  register: (userData) => mockAuthService.register(userData),
  logout: () => mockAuthService.logout(),
  refreshToken: () => mockAuthService.refreshToken(),
  getProfile: () => mockAuthService.getProfile(),
  updateProfile: (data) => mockAuthService.updateProfile(data),
}
