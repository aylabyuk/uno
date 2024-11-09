import { useIsHost, usePlayersState } from 'playroomkit'
import { MutableRefObject, useEffect } from 'react'
import { Game } from 'uno-engine'
import { PlayerActionType } from '../../types/types'

const useHostListener = (
  gameRef: MutableRefObject<Game | null>,
  requestUpdate: () => void,
) => {
  const isHost = useIsHost()

  const currentPlayer = usePlayersState('action').find(
    playerState =>
      playerState.player.getProfile().name ===
      gameRef.current?.currentPlayer.name,
  )

  useEffect(() => {
    if (!isHost || !gameRef.current || !currentPlayer) return

    const action = currentPlayer.state as PlayerActionType

    try {
      switch (action.type) {
        case 'draw':
          gameRef.current.draw()
          break
        case 'play':
          gameRef.current.play(action.card)
          break
        case 'pass':
          gameRef.current.pass()
          break

        default:
          break
      }

      currentPlayer.player.setState(
        'action',
        {
          type: 'idle',
        },
        true,
      )
      requestUpdate()
    } catch (error) {
      console.log('HOST', error)
    }
  }, [currentPlayer, gameRef, isHost, requestUpdate])
}

export default useHostListener
