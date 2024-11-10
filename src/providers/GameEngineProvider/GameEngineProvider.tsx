import GameEngineContext from './GameEngineContext'

import { useRef } from 'react'

import useHostListener from './useHostListener'
import useGameHostState from './useGameHostState'
import { UnoGame } from '../../types/UnoGame'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  // !Important: gameRef is only available on HOST, do not use on client
  const gameRef = useRef<UnoGame | null>(null)

  const gameState = useGameHostState(gameRef)

  useHostListener(gameRef, gameState?.requestUpdate)

  if (!gameState) return null

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
