import GameEngineContext from './GameEngineContext'

import { useRef } from 'react'

import useHostListener from './useHostListener'
import useGameHostState from './useGameHostState'
import { UnoGame } from '../../types/UnoGame'
import usePlayerActions from './usePlayerActions'
import { me } from 'playroomkit'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const playerActions = usePlayerActions()
  const myPlayer = me()

  // !Important: gameRef is only available on HOST, do not use on client
  const gameRef = useRef<UnoGame | null>(null)

  const gameState = useGameHostState(gameRef)

  useHostListener(gameRef, gameState?.requestUpdate)

  const isCurrentPlayer =
    gameRef.current?.currentPlayer?.name === myPlayer.getProfile().name

  if (!gameState) return null

  return (
    <GameEngineContext.Provider
      value={{ ...gameState, isCurrentPlayer, playerActions }}
    >
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
