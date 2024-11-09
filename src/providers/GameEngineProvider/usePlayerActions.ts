import { me, usePlayerState } from 'playroomkit'
import { Card } from 'uno-engine'
import { PlayerActionType } from '../../types/types'
import { serializedCard } from '../../utils/CardSerializer/serializeCards'

const usePlayerActions = () => {
  const myPlayer = me()

  const [, setAction] = usePlayerState<PlayerActionType>(myPlayer, 'action', {
    type: 'idle',
  })

  const draw = () => {
    setAction(
      {
        type: 'draw',
      },
      true,
    )
  }

  const play = (card: Card) => {
    setAction(
      {
        type: 'play',
        card: serializedCard(card),
      },
      true,
    )
  }

  const pass = () => {
    setAction(
      {
        type: 'pass',
      },
      true,
    )
  }

  return {
    draw,
    play,
    pass,
  }
}

export default usePlayerActions
