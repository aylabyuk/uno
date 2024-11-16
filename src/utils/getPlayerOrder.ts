import { PlayerState } from 'playroomkit'

const getPlayerOrder = (players: PlayerState[], me: PlayerState) => {
  const meIndex = players.findIndex(
    p => p.getProfile().name === me.getProfile().name,
  )

  if (meIndex === -1) {
    throw new Error(`${me} is not in the players list.`)
  }

  // Calculate the indices for left, right, and middle
  const leftIndex = (meIndex - 1 + players.length) % players.length
  const rightIndex = (meIndex + 1) % players.length
  const middleIndex = (meIndex + 2) % players.length

  return {
    left: players[leftIndex],
    right: players[rightIndex],
    middle: players[middleIndex],
  }
}

export default getPlayerOrder
