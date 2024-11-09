import { useIsHost } from 'playroomkit'
import { MutableRefObject, useEffect } from 'react'
import { Game } from 'uno-engine'
import { PlayerActionType } from '../../types/types'
import { getUnoCard } from '../../utils/CardSerializer/getUnoCards'
import usePlayers from './usePlayers'

const useHostListener = (
  gameRef: MutableRefObject<Game | null>,
  requestUpdate: () => void,
) => {
  const isHost = useIsHost()

  const { currentPlayerState } = usePlayers()

  const action = currentPlayerState?.getState('action') as PlayerActionType

  useEffect(() => {
    if (!isHost || !gameRef.current || !currentPlayerState) return

    try {
      switch (action.type) {
        case 'draw':
          gameRef.current.draw()
          break
        case 'play':
          gameRef.current.play(getUnoCard(action.card))
          break
        case 'pass':
          gameRef.current.pass()
          break

        default:
          break
      }

      currentPlayerState.setState(
        'action',
        {
          type: 'idle',
        },
        true,
      )
      requestUpdate()
    } catch (error) {
      console.error('HOST', error)
    }
  }, [action, currentPlayerState, gameRef, isHost, requestUpdate])
}

export default useHostListener
