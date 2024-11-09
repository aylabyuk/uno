import { PlayerState, usePlayerState } from 'playroomkit'
import { Card } from 'uno-engine'
import { PlayerActionType } from '../../types/types'

const usePlayerActions = (player: PlayerState) => {
  const [, setAction] = usePlayerState<PlayerActionType>(player, 'action', {
    type: 'idle',
  })

  const draw = () => {
    setAction({
      type: 'draw',
    })
  }

  const play = (card: Card) => {
    setAction({
      type: 'play',
      card,
    })
  }

  const pass = () => {
    setAction({
      type: 'pass',
    })
  }

  return {
    draw,
    play,
    pass,
  }
}

export default usePlayerActions
