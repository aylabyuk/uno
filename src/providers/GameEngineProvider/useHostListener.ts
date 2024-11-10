import { useIsHost } from 'playroomkit'
import { MutableRefObject, useEffect } from 'react'
import { Game } from 'uno-engine'
import { PlayerActionType } from '../../types/types'
import { getUnoCard } from '../../utils/CardSerializer/getUnoCards'
import usePlayers from './usePlayers'

const useHostListener = (
  gameRef: MutableRefObject<Game | null>,
  requestUpdate?: () => void,
) => {
  const isHost = useIsHost()

  const players = usePlayers()
  const currentPlayerName = gameRef.current?.currentPlayer.name
  const currentPlayer = players.find(
    player => player.getProfile().name === currentPlayerName,
  )
  const action = currentPlayer?.getState('action') as PlayerActionType

  useEffect(() => {
    if (
      !isHost ||
      !gameRef.current ||
      !currentPlayer ||
      !requestUpdate ||
      !action
    )
      return

    console.log({
      actionType: action.type,
      player: currentPlayer.getProfile().name,
    })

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

      currentPlayer.setState(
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
  }, [action, currentPlayer, gameRef, isHost, requestUpdate])
}

export default useHostListener
