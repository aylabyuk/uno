import { createContext } from 'react'

import { GameDirection, GameEngineContextType } from '../../types/types'

const GameEngineContext = createContext<GameEngineContextType>({
  currentPlayer: '',
  nextPlayer: '',
  cardsInDeck: [],
  cardsOnPile: [],
  playingDirection: GameDirection.CLOCKWISE,
  players: [],
})

export default GameEngineContext
