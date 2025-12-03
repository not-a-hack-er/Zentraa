// Application constants
export const APP_CONFIG = {
  NAME: 'Zentraa',
  DESCRIPTION: 'The ultimate gaming marketplace for gamers, by gamers',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@zentraa.com',
  SOCIAL: {
    TWITTER: 'https://twitter.com/zentraa',
    DISCORD: 'https://discord.gg/zentraa',
  }
}

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
    REFRESH: '/auth/refresh',
  },
  LISTINGS: {
    BASE: '/listings',
    SEARCH: '/listings/search',
    CATEGORIES: '/listings/categories',
    USER: '/listings/user',
  },
  TRANSACTIONS: {
    BASE: '/transactions',
    USER: '/transactions/user',
  },
  REVIEWS: {
    BASE: '/reviews',
    LISTING: '/reviews/listing',
    USER: '/reviews/user',
  },
  UPLOAD: {
    IMAGE: '/upload/image',
  }
}

// Listing categories
export const CATEGORIES = [
  'PC Games',
  'Console Games',
  'Digital Items',
  'In-Game Currency',
  'Accounts',
  'Collectibles',
  'Hardware',
  'Accessories',
  'Other'
]

// Item conditions
export const CONDITIONS = [
  { value: 'New', label: 'New', color: 'bg-green-500' },
  { value: 'Like New', label: 'Like New', color: 'bg-blue-500' },
  { value: 'Good', label: 'Good', color: 'bg-yellow-500' },
  { value: 'Fair', label: 'Fair', color: 'bg-orange-500' },
  { value: 'Poor', label: 'Poor', color: 'bg-red-500' },
]

// Platform options
export const PLATFORMS = [
  'PC',
  'PlayStation 5',
  'PlayStation 4',
  'Xbox Series X|S',
  'Xbox One',
  'Nintendo Switch',
  'Mobile',
  'Cross-Platform',
  'Other'
]

// Game genres
export const GENRES = [
  'Action',
  'Adventure',
  'RPG',
  'FPS',
  'Strategy',
  'Sports',
  'Racing',
  'Simulation',
  'Horror',
  'Indie',
  'MMO',
  'Battle Royale',
  'Puzzle',
  'Arcade',
  'Other'
]

// Currency formatting
export const CURRENCY_FORMAT = {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
}

// Date formatting
export const DATE_FORMATS = {
  SHORT: 'MMM dd, yyyy',
  LONG: 'MMMM dd, yyyy',
  WITH_TIME: 'MMM dd, yyyy HH:mm',
  RELATIVE: 'relative'
}

// File upload constraints
export const UPLOAD_CONFIG = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
  MAX_IMAGES_PER_LISTING: 10
}

// Auction settings
export const AUCTION_CONFIG = {
  MIN_DURATION: 1 * 60 * 60 * 1000, // 1 hour
  MAX_DURATION: 7 * 24 * 60 * 60 * 1000, // 7 days
  BID_INCREMENT_PERCENTAGE: 0.05, // 5%
  AUTO_EXTEND_TIME: 5 * 60 * 1000 // 5 minutes
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
  DEFAULT_PAGE: 1
}

// Validation rules
export const VALIDATION_RULES = {
  USERNAME: {
    MIN_LENGTH: 3,
    MAX_LENGTH: 20,
    PATTERN: /^[a-zA-Z0-9_]+$/
  },
  PASSWORD: {
    MIN_LENGTH: 6,
    MAX_LENGTH: 100
  },
  EMAIL: {
    MAX_LENGTH: 254
  },
  LISTING: {
    TITLE: {
      MIN_LENGTH: 5,
      MAX_LENGTH: 100
    },
    DESCRIPTION: {
      MIN_LENGTH: 10,
      MAX_LENGTH: 2000
    },
    PRICE: {
      MIN: 0.01,
      MAX: 1000000
    }
  }
}

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  UNKNOWN_ERROR: 'An unexpected error occurred.'
}

// Success messages
export const SUCCESS_MESSAGES = {
  LISTING_CREATED: 'Listing created successfully!',
  LISTING_UPDATED: 'Listing updated successfully!',
  LISTING_DELETED: 'Listing deleted successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  TRANSACTION_COMPLETED: 'Transaction completed successfully!',
  BID_PLACED: 'Bid placed successfully!'
}