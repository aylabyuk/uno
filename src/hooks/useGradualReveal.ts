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
    // Only run the interval if there are items left to reveal
    if (visibleCount < totalItems) {
      const interval = setInterval(() => {
        setVisibleCount(prev => Math.min(prev + 1, totalItems))
      }, intervalDuration)

      return () => clearInterval(interval) // Clear interval on cleanup
    }
  }, [visibleCount, totalItems, intervalDuration])

  return visibleCount
}

export default useGradualReveal
