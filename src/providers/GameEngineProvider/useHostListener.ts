import { useIsHost, usePlayersState } from 'playroomkit'
import { MutableRefObject, useEffect } from 'react'

import { getUnoCard } from '../../utils/CardSerializer/getUnoCards'
import { UnoGame } from '../../types/UnoGame'
import { PlayerActionType } from '../../types/types'

const useHostListener = (
  gameRef: MutableRefObject<UnoGame | null>,
  requestUpdate?: () => void,
) => {
  const isHost = useIsHost()

  const playersState = usePlayersState('action')
  const currentPlayer = playersState.find(
    player => player.state?.type !== 'idle',
  )

  useEffect(() => {
    if (!isHost || !gameRef.current || !currentPlayer || !requestUpdate) return

    const action = currentPlayer.state as PlayerActionType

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

      currentPlayer.player.setState(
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
  }, [currentPlayer, gameRef, isHost, requestUpdate])
}

export default useHostListener
