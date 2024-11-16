import { usePlayersList } from 'playroomkit'
import { useMemo } from 'react'

/**
 * Get a cached and sorted list of players in the correct order
 * @returns {PlayerState[]} Cached and sorted list of players
 */
const usePlayers = () => {
  const players = usePlayersList(true)

  // Memoize the sorted players list to prevent unnecessary computations
  const sortedPlayers = useMemo(() => {
    return [...players].sort((a, b) => a.id.localeCompare(b.id))
  }, [players])

  return sortedPlayers
}

export default usePlayers
