import { createContext } from 'react'
import { Game } from 'uno-engine'

export type GameEngineContextType = {
  game: Game | null
}

const GameEngineContext = createContext<GameEngineContextType>({
  game: null,
})

export default GameEngineContext
