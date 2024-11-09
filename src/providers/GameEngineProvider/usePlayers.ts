import { usePlayersList } from 'playroomkit'
import useGameEngine from './useGameEngine'

/**
 * Get list of players in the correct order
 * @returns {PlayerState[]} List of players from playroomkit
 */
const usePlayers = () => {
  const { currentPlayer } = useGameEngine()

  const players = usePlayersList(true)
  players.sort((a, b) => a.id.localeCompare(b.id)) // sort player so it is in consistent order

  const currentPlayerState = players.find(
    p => p.getProfile().name === currentPlayer?.name,
  )!

  return { players, currentPlayerState }
}

export default usePlayers
