import { me, usePlayerState } from 'playroomkit'
import { Card, Color } from 'uno-engine'
import { PlayerActions, PlayerActionType } from '../../types/types'
import { serializedCard } from '../../utils/CardSerializer/serializeCards'

const usePlayerActions = (): PlayerActions => {
  const player = me()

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

  const playWild = (card: Card, color: Color) => {
    setAction(
      {
        type: 'playWild',
        card: serializedCard(card),
        color,
      },
      false,
    )
  }

  return {
    draw,
    play,
    pass,
    playWild,
  }
}

export default usePlayerActions
