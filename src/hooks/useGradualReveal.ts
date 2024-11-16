import { useEffect, useState } from 'react'

/**
 * Custom hook to gradually reveal items over time.
 * @param {number} totalItems - Total number of items to reveal.
 * @param {number} intervalDuration - Interval duration in milliseconds.
 * @returns {number} - The current count of items to display.
 */
const useGradualReveal = (totalItems: number, intervalDuration = 100) => {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount < totalItems) {
      const interval = setInterval(() => {
        setVisibleCount(prev => {
          const nextCount = prev + 1
          if (nextCount >= totalItems) {
            clearInterval(interval) // Clear interval early if all items are revealed
          }
          return Math.min(nextCount, totalItems)
        })
      }, intervalDuration)

      return () => clearInterval(interval)
    }
  }, [totalItems, intervalDuration, visibleCount]) // Only run effect when these values change

  return visibleCount
}

export default useGradualReveal
