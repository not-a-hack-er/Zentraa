// Mock Listing Service
// Simulates backend listing management without requiring a real API server

const LISTINGS_STORAGE_KEY = 'zentraa_listings'

// Demo listings for initial data
const DEMO_LISTINGS = [
    {
        id: '1',
        title: 'Cyberpunk 2077 Collector\'s Edition',
        description: 'Brand new, sealed Cyberpunk 2077 Collector\'s Edition for PC. Includes steelbook case, art book, soundtrack, and exclusive in-game items.',
        category: 'PC Games',
        price: 149.99,
        condition: 'New',
        images: ['https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400'],
        isAuction: false,
        auctionEnd: null,
        seller: {
            id: '1',
            name: 'DemoUser',
            username: 'DemoUser',
            rating: 4.8,
            totalSales: 127
        },
        status: 'active',
        views: 342,
        likes: 28,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        title: 'PlayStation 5 Digital Edition',
        description: 'Like new PS5 Digital Edition. Used for only 3 months. Includes controller and all cables. No scratches or damages.',
        category: 'Hardware',
        price: 399.99,
        condition: 'Like New',
        images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400'],
        isAuction: true,
        auctionEnd: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        seller: {
            id: '2',
            name: 'GameCollector',
            username: 'gamecollector',
            rating: 4.9,
            totalSales: 89
        },
        status: 'active',
        views: 567,
        likes: 45,
        currentBid: 350,
        bids: 12,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '3',
        title: 'Fortnite Rare Skins Account',
        description: 'Level 300+ account with 50+ rare skins including Skull Trooper, Renegade Raider, and more. Full access transfer.',
        category: 'Accounts',
        price: 299.99,
        condition: 'Good',
        images: ['https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400'],
        isAuction: false,
        auctionEnd: null,
        seller: {
            id: '3',
            name: 'ProGamer',
            username: 'progamer',
            rating: 4.6,
            totalSales: 45
        },
        status: 'active',
        views: 892,
        likes: 67,
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
    }
]

// Initialize storage with demo data if not exists
const initializeStorage = () => {
    const listings = localStorage.getItem(LISTINGS_STORAGE_KEY)
    if (!listings) {
        localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(DEMO_LISTINGS))
    }
}

// Get all listings from storage
const getListings = () => {
    initializeStorage()
    const listings = localStorage.getItem(LISTINGS_STORAGE_KEY)
    return JSON.parse(listings)
}

// Save listings to storage
const saveListings = (listings) => {
    try {
        localStorage.setItem(LISTINGS_STORAGE_KEY, JSON.stringify(listings))
    } catch (error) {
        if (error.name === 'QuotaExceededError' || error.code === 22) {
            throw {
                response: {
                    status: 507,
                    data: { message: 'Storage full! Images are too large. Please try fewer or smaller images.' }
                }
            }
        }
        throw error
    }
}

// Get current user from localStorage
const getCurrentUser = () => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
}

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

// Mock Listing Service
export const mockListingService = {
    // Get all listings
    getAll: async (params = {}) => {
        await delay(600)
        let listings = getListings()

        // Apply filters if provided
        if (params.category) {
            listings = listings.filter(l => l.category === params.category)
        }
        if (params.minPrice) {
            listings = listings.filter(l => l.price >= parseFloat(params.minPrice))
        }
        if (params.maxPrice) {
            listings = listings.filter(l => l.price <= parseFloat(params.maxPrice))
        }

        return { data: listings }
    },

    // Get listing by ID
    getById: async (id) => {
        await delay(400)
        const listings = getListings()
        const listing = listings.find(l => l.id === id)

        if (!listing) {
            throw {
                response: {
                    status: 404,
                    data: { message: 'Listing not found' }
                }
            }
        }

        return { data: listing }
    },

    // Create new listing
    create: async (data) => {
        await delay(800)

        const currentUser = getCurrentUser()
        console.log('MockListingService: create called')
        console.log('MockListingService: localStorage user:', localStorage.getItem('user'))
        console.log('MockListingService: parsed user:', currentUser)

        if (!currentUser) {
            console.error('MockListingService: No user found in localStorage!')
            throw {
                response: {
                    status: 401,
                    data: { message: 'You must be logged in to create a listing' }
                }
            }
        }

        const listings = getListings()
        const newListing = {
            id: Date.now().toString(),
            ...data,
            seller: {
                id: currentUser.id,
                name: `${currentUser.firstName} ${currentUser.lastName}`,
                username: currentUser.username,
                rating: 5.0,
                totalSales: 0
            },
            status: 'active',
            views: 0,
            likes: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }

        listings.unshift(newListing) // Add to beginning
        saveListings(listings)

        return { data: newListing }
    },

    // Update listing
    update: async (id, data) => {
        await delay(700)

        const listings = getListings()
        const index = listings.findIndex(l => l.id === id)

        if (index === -1) {
            throw {
                response: {
                    status: 404,
                    data: { message: 'Listing not found' }
                }
            }
        }

        listings[index] = {
            ...listings[index],
            ...data,
            updatedAt: new Date().toISOString()
        }

        saveListings(listings)
        return { data: listings[index] }
    },

    // Delete listing
    delete: async (id) => {
        await delay(500)

        const listings = getListings()
        const filtered = listings.filter(l => l.id !== id)

        if (filtered.length === listings.length) {
            throw {
                response: {
                    status: 404,
                    data: { message: 'Listing not found' }
                }
            }
        }

        saveListings(filtered)
        return { data: { message: 'Listing deleted successfully' } }
    },

    // Get user's listings
    getUserListings: async () => {
        await delay(600)

        const currentUser = getCurrentUser()
        if (!currentUser) {
            throw {
                response: {
                    status: 401,
                    data: { message: 'You must be logged in' }
                }
            }
        }

        const listings = getListings()
        const userListings = listings.filter(l => l.seller.id === currentUser.id)

        return { data: userListings }
    },

    // Search listings
    search: async (query) => {
        await delay(500)

        const listings = getListings()
        const searchTerm = query.toLowerCase()

        const results = listings.filter(l =>
            l.title.toLowerCase().includes(searchTerm) ||
            l.description.toLowerCase().includes(searchTerm) ||
            l.category.toLowerCase().includes(searchTerm)
        )

        return { data: results }
    },

    // Get categories
    getCategories: async () => {
        await delay(300)

        const categories = [
            { id: '1', name: 'PC Games', count: 45 },
            { id: '2', name: 'Console Games', count: 32 },
            { id: '3', name: 'Digital Items', count: 28 },
            { id: '4', name: 'In-Game Currency', count: 19 },
            { id: '5', name: 'Accounts', count: 15 },
            { id: '6', name: 'Collectibles', count: 12 },
            { id: '7', name: 'Hardware', count: 8 },
            { id: '8', name: 'Other', count: 5 }
        ]

        return { data: categories }
    },

    // Admin: Get pending listings
    getPending: async () => {
        await delay(500)
        const listings = getListings()
        const pending = listings.filter(l => l.status === 'pending')
        return { data: pending }
    },

    // Admin: Approve listing
    approve: async (id) => {
        await delay(400)
        const listings = getListings()
        const index = listings.findIndex(l => l.id === id)

        if (index !== -1) {
            listings[index].status = 'active'
            listings[index].updatedAt = new Date().toISOString()
            saveListings(listings)
        }

        return { data: listings[index] }
    },

    // Admin: Reject listing
    reject: async (id, reason) => {
        await delay(400)
        const listings = getListings()
        const index = listings.findIndex(l => l.id === id)

        if (index !== -1) {
            listings[index].status = 'rejected'
            listings[index].rejectionReason = reason
            listings[index].updatedAt = new Date().toISOString()
            saveListings(listings)
        }

        return { data: listings[index] }
    }
}

export default mockListingService
