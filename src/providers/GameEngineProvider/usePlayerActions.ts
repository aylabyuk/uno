import { me, usePlayerState } from 'playroomkit'
import { Card } from 'uno-engine'
import { PlayerActionType } from '../../types/types'
import { serializedCard } from '../../utils/CardSerializer/serializeCards'
import usePlayers from './usePlayers'

const usePlayerActions = (playerName?: string) => {
  const players = usePlayers()
  const player = players.find(p => p.getProfile().name === playerName) || me()

  const [, setAction] = usePlayerState<PlayerActionType>(player, 'action', {
    type: 'idle',
  })

  const draw = () => {
    setAction(
      {
        type: 'draw',
      },
      false,
    )
  }

  const play = (card: Card) => {
    setAction(
      {
        type: 'play',
        card: serializedCard(card),
      },
      false,
    )
  }

  const pass = () => {
    setAction(
      {
        type: 'pass',
      },
      false,
    )
  }

  return {
    draw,
    play,
    pass,
  }
}

export default usePlayerActions
