// Mock Authentication Service
// Simulates backend authentication without requiring a real API server

const USERS_STORAGE_KEY = 'zentraa_users'
const DEMO_USER = {
  id: '1',
  email: 'demo@zentraa.com',
  password: 'demo123', // In real app, this would be hashed
  username: 'DemoUser',
  firstName: 'Demo',
  lastName: 'User',
  avatar: null,
  createdAt: new Date().toISOString()
}

// Initialize demo user in storage if not exists
const initializeStorage = () => {
  const users = localStorage.getItem(USERS_STORAGE_KEY)
  if (!users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([DEMO_USER]))
  }
}

// Get all users from storage
const getUsers = () => {
  initializeStorage()
  const users = localStorage.getItem(USERS_STORAGE_KEY)
  return JSON.parse(users)
}

// Save users to storage
const saveUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

// Generate a simple mock JWT token
const generateToken = (userId) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const payload = btoa(JSON.stringify({ 
    userId, 
    exp: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
  }))
  const signature = btoa(`mock-signature-${userId}`)
  return `${header}.${payload}.${signature}`
}

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Mock Auth Service
export const mockAuthService = {
  // Login
  login: async (credentials) => {
    await delay(800) // Simulate network delay
    
    const { email, password } = credentials
    const users = getUsers()
    const user = users.find(u => u.email === email)
    
    if (!user) {
      throw {
        response: {
          data: { message: 'User not found. Please check your email.' }
        }
      }
    }
    
    if (user.password !== password) {
      throw {
        response: {
          data: { message: 'Incorrect password. Please try again.' }
        }
      }
    }
    
    // Remove password from user object before returning
    const { password: _, ...userWithoutPassword } = user
    const token = generateToken(user.id)
    
    return {
      data: {
        token,
        user: userWithoutPassword
      }
    }
  },
  
  // Register
  register: async (userData) => {
    await delay(1000) // Simulate network delay
    
    const { email, password, username, firstName, lastName } = userData
    const users = getUsers()
    
    // Validate email uniqueness
    if (users.find(u => u.email === email)) {
      throw {
        response: {
          data: { message: 'Email already registered. Please use a different email.' }
        }
      }
    }
    
    // Validate username uniqueness
    if (users.find(u => u.username === username)) {
      throw {
        response: {
          data: { message: 'Username already taken. Please choose a different username.' }
        }
      }
    }
    
    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In real app, this would be hashed
      username,
      firstName,
      lastName,
      avatar: null,
      createdAt: new Date().toISOString()
    }
    
    users.push(newUser)
    saveUsers(users)
    
    // Remove password from user object before returning
    const { password: _, ...userWithoutPassword } = newUser
    const token = generateToken(newUser.id)
    
    return {
      data: {
        token,
        user: userWithoutPassword
      }
    }
  },
  
  // Logout
  logout: async () => {
    await delay(200)
    return { data: { message: 'Logged out successfully' } }
  },
  
  // Refresh Token
  refreshToken: async () => {
    await delay(300)
    const token = localStorage.getItem('token')
    if (!token) {
      throw {
        response: {
          status: 401,
          data: { message: 'No token found' }
        }
      }
    }
    
    // Generate new token
    const payload = JSON.parse(atob(token.split('.')[1]))
    const newToken = generateToken(payload.userId)
    
    return {
      data: { token: newToken }
    }
  },
  
  // Get Profile
  getProfile: async () => {
    await delay(400)
    const userStr = localStorage.getItem('user')
    if (!userStr) {
      throw {
        response: {
          status: 401,
          data: { message: 'Not authenticated' }
        }
      }
    }
    
    const user = JSON.parse(userStr)
    const users = getUsers()
    const fullUser = users.find(u => u.id === user.id)
    
    if (!fullUser) {
      throw {
        response: {
          status: 404,
          data: { message: 'User not found' }
        }
      }
    }
    
    const { password: _, ...userWithoutPassword } = fullUser
    return { data: userWithoutPassword }
  },
  
  // Update Profile
  updateProfile: async (data) => {
    await delay(600)
    const userStr = localStorage.getItem('user')
    if (!userStr) {
      throw {
        response: {
          status: 401,
          data: { message: 'Not authenticated' }
        }
      }
    }
    
    const currentUser = JSON.parse(userStr)
    const users = getUsers()
    const userIndex = users.findIndex(u => u.id === currentUser.id)
    
    if (userIndex === -1) {
      throw {
        response: {
          status: 404,
          data: { message: 'User not found' }
        }
      }
    }
    
    // Update user data
    users[userIndex] = {
      ...users[userIndex],
      ...data,
      password: users[userIndex].password // Don't allow password change through this endpoint
    }
    
    saveUsers(users)
    
    const { password: _, ...userWithoutPassword } = users[userIndex]
    return { data: userWithoutPassword }
  }
}

export default mockAuthService
