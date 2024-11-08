import { createContext } from 'react'
import { Card, Game } from 'uno-engine'

export type GameEngineContextType = {
  game: Game | null
  pile: Card[]
}

const GameEngineContext = createContext<GameEngineContextType>({
  game: null,
  pile: [],
})

export default GameEngineContext
