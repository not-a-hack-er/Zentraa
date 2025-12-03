// Local storage utilities with error handling

const STORAGE_KEYS = {
  TOKEN: 'zentraa_token',
  USER: 'zentraa_user',
  THEME: 'zentraa_theme',
  CART: 'zentraa_cart',
  RECENT_SEARCHES: 'zentraa_recent_searches'
}

export const storage = {
  // Get item from localStorage
  get: (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error)
      return null
    }
  },

  // Set item in localStorage
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error setting ${key} in localStorage:`, error)
      return false
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error)
      return false
    }
  },

  // Clear all app data from localStorage
  clear: () => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key)
      })
      return true
    } catch (error) {
      console.error('Error clearing localStorage:', error)
      return false
    }
  }
}

// Specific storage helpers
export const authStorage = {
  getToken: () => storage.get(STORAGE_KEYS.TOKEN),
  setToken: (token) => storage.set(STORAGE_KEYS.TOKEN, token),
  getUser: () => storage.get(STORAGE_KEYS.USER),
  setUser: (user) => storage.set(STORAGE_KEYS.USER, user),
  clear: () => {
    storage.remove(STORAGE_KEYS.TOKEN)
    storage.remove(STORAGE_KEYS.USER)
  }
}

export const themeStorage = {
  getTheme: () => storage.get(STORAGE_KEYS.THEME) || 'dark',
  setTheme: (theme) => storage.set(STORAGE_KEYS.THEME, theme)
}

export const cartStorage = {
  getCart: () => storage.get(STORAGE_KEYS.CART) || [],
  setCart: (cart) => storage.set(STORAGE_KEYS.CART, cart),
  clearCart: () => storage.remove(STORAGE_KEYS.CART)
}

export const searchStorage = {
  getRecentSearches: () => storage.get(STORAGE_KEYS.RECENT_SEARCHES) || [],
  addSearch: (query) => {
    const searches = searchStorage.getRecentSearches()
    const newSearches = [query, ...searches.filter(s => s !== query)].slice(0, 10)
    storage.set(STORAGE_KEYS.RECENT_SEARCHES, newSearches)
    return newSearches
  },
  clearSearches: () => storage.remove(STORAGE_KEYS.RECENT_SEARCHES)
}