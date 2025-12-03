import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Home = () => {
  const features = [
    {
      title: "Secure Trading",
      description: "Blockchain-verified ownership and secure escrow system",
      icon: "🛡️"
    },
    {
      title: "Live Auctions",
      description: "Real-time bidding with countdown timers",
      icon: "⚡"
    },
    {
      title: "Global Marketplace",
      description: "Connect with gamers worldwide",
      icon: "🌍"
    },
    {
      title: "Instant Transactions",
      description: "Fast and secure payment processing",
      icon: "💳"
    }
  ]

  const trendingGames = [
    { name: "Cyberpunk 2077", items: 234 },
    { name: "Elden Ring", items: 189 },
    { name: "Call of Duty", items: 167 },
    { name: "Fortnite", items: 145 },
    { name: "Minecraft", items: 132 },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-orbitron font-bold mb-6">
              <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">
                ZENTRAA
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              The ultimate gaming marketplace. Trade, sell, and discover rare gaming items with blockchain security.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/marketplace"
                className="bg-gradient-to-r from-neon-blue to-neon-purple text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-neon-blue/20 transition-all duration-300"
              >
                Explore Marketplace
              </Link>
              <Link
                to="/create-listing"
                className="border-2 border-neon-blue text-neon-blue px-8 py-4 rounded-lg font-semibold text-lg hover:bg-neon-blue hover:text-white transition-all duration-300"
              >
                Start Selling
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-orbitron font-bold text-white mb-4">
              Why Choose Zentraa?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built for gamers by gamers. Experience the future of gaming commerce.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-dark-100 p-6 rounded-xl border border-gray-700 hover:border-neon-blue/50 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Games */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-orbitron font-bold text-white mb-4">
              Trending Games
            </h2>
            <p className="text-xl text-gray-300">
              Most active trading communities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {trendingGames.map((game, index) => (
              <motion.div
                key={game.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-dark-200 p-4 rounded-lg border border-gray-700 hover:border-neon-green transition-all duration-300 group cursor-pointer"
              >
                <h3 className="font-semibold text-white mb-2 group-hover:text-neon-green transition-colors">
                  {game.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {game.items} items
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-neon-blue/10 to-neon-purple/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-orbitron font-bold text-white mb-4">
              Ready to Join the Revolution?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Start trading today and experience gaming commerce like never before.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-gradient-to-r from-neon-blue to-neon-purple text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-neon-blue/20 transition-all duration-300"
              >
                Create Account
              </Link>
              <Link
                to="/marketplace"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-dark-100 transition-all duration-300"
              >
                Browse Listings
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home