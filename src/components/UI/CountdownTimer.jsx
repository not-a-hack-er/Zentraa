import React, { useState, useEffect } from 'react'

const CountdownTimer = ({ endTime, onComplete, className = '' }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft())

  function calculateTimeLeft() {
    const difference = new Date(endTime).getTime() - new Date().getTime()
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      expired: false
    }
  }

  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft()
      setTimeLeft(newTimeLeft)

      if (newTimeLeft.expired && onComplete) {
        onComplete()
        clearInterval(timer)
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [endTime, onComplete])

  if (timeLeft.expired) {
    return (
      <div className={`text-red-500 font-semibold ${className}`}>
        Auction Ended
      </div>
    )
  }

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <div className="text-center">
        <div className="bg-dark-300 rounded-lg p-2 min-w-12">
          <span className="text-xl font-bold text-neon-green">
            {timeLeft.days.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-xs text-gray-400 mt-1">Days</span>
      </div>
      
      <div className="text-center">
        <div className="bg-dark-300 rounded-lg p-2 min-w-12">
          <span className="text-xl font-bold text-neon-green">
            {timeLeft.hours.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-xs text-gray-400 mt-1">Hours</span>
      </div>
      
      <div className="text-center">
        <div className="bg-dark-300 rounded-lg p-2 min-w-12">
          <span className="text-xl font-bold text-neon-green">
            {timeLeft.minutes.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-xs text-gray-400 mt-1">Minutes</span>
      </div>
      
      <div className="text-center">
        <div className="bg-dark-300 rounded-lg p-2 min-w-12">
          <span className="text-xl font-bold text-neon-green">
            {timeLeft.seconds.toString().padStart(2, '0')}
          </span>
        </div>
        <span className="text-xs text-gray-400 mt-1">Seconds</span>
      </div>
    </div>
  )
}

export default CountdownTimer