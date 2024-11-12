import { createContext } from 'react'

import { GameDirection, GameEngineContextType } from '../../types/types'

const GameEngineContext = createContext<GameEngineContextType>({
  currentPlayer: null,
  cardsInDeck: [],
  cardsOnPile: [],
  playingDirection: GameDirection.CLOCKWISE,
  players: [],
  startGame: function (): void {
    throw new Error('Function not implemented.')
  },
})

export default GameEngineContext
