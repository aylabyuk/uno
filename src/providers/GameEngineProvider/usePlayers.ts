import { usePlayersList } from 'playroomkit'

/**
 * Get list of players in the correct order
 * @returns {PlayerState[]} List of players from playroomkit
 */
const usePlayers = () => {
  const players = usePlayersList(true)
  players.sort((a, b) => a.id.localeCompare(b.id)) // sort player so it is in consistent order

  return players
}

export default usePlayers
