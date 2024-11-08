import { usePlayersList } from 'playroomkit'
import GameEngineContext, { GameEngineContextType } from './GameEngineContext'
import { Game } from 'uno-engine'
import { button, useControls } from 'leva'
import { useState } from 'react'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [game, setGame] = useState<Game | null>(null)

  const players = usePlayersList(true)

  const playerIds = players
    .sort((a, b) => a.id.localeCompare(b.id)) // sort players so it is consistent order
    .map(player => player.id)

  useControls({
    ['New Game']: button(() => setGame(new Game(playerIds))),
  })

  const gameState: GameEngineContextType = {
    game,
  }

  window.game = game

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
