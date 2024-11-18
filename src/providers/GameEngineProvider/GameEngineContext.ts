import { createContext } from 'react'

import { GameDirection, GameEngineContextType } from '../../types/types'

const GameEngineContext = createContext<GameEngineContextType>({
  currentPlayer: null,
  cardsInDeck: [],
  cardsOnPile: [],
  playingDirection: GameDirection.CLOCKWISE,
  players: [],
  isCurrentPlayer: false,
  playerActions: {
    draw: function (): void {
      throw new Error('Function not implemented.')
    },
    play: function (): void {
      throw new Error('Function not implemented.')
    },
    pass: function (): void {
      throw new Error('Function not implemented.')
    },
    playWild: function (): void {
      throw new Error('Function not implemented.')
    },
  },
  startGame: function (): void {
    throw new Error('Function not implemented.')
  },
})

export default GameEngineContext
