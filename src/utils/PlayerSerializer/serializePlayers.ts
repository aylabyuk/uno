import type { Player } from 'uno-engine/dist/src/player'
import { SerializedPlayer } from '../../types/types'
import { serializedCards } from '../CardSerializer/serializeCards'

const serializedPlayer = (player: Player): SerializedPlayer => {
  return {
    name: player.name,
    hand: serializedCards(player.hand),
  }
}

const serializedPlayers = (players: Player[]): SerializedPlayer[] => {
  return players.map(serializedPlayer)
}

export { serializedPlayer, serializedPlayers }
