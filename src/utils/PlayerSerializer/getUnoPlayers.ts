import { SerializedPlayer, UnoPlayer } from '../../types/types'
import { getUnoCards } from '../CardSerializer/getUnoCards'

const getUnoPlayer = (player: SerializedPlayer): UnoPlayer => {
  console.log(player)

  return {
    name: player.name,
    hand: getUnoCards(player.hand),
  }
}

const getUnoPlayers = (players: SerializedPlayer[]): UnoPlayer[] => {
  return players.map(getUnoPlayer)
}

export { getUnoPlayer, getUnoPlayers }
