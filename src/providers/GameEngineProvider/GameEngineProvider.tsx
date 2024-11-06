import { usePlayersList } from 'playroomkit'
import GameEngineContext, { GameEngineContextType } from './GameEngineContext'
import { Game } from 'uno-engine'
import { NUM_OF_PLAYERS_REQUIRED } from '../../constants/constants'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const players = usePlayersList(true)
  const playerIds = players
    .sort((a, b) => a.id.localeCompare(b.id)) // sort players so it is consistent order
    .map(player => player.id)

  // start the game when there is enough number of players
  // const game =
  //   playerIds.length === NUM_OF_PLAYERS_REQUIRED ? new Game(playerIds) : null

  const game = new Game([...playerIds, 'test1', 'test2', 'test3'])

  const gameState: GameEngineContextType = {
    game,
  }

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
