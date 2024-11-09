import GameEngineContext from './GameEngineContext'

import { getUnoCards } from '../../utils/CardSerializer/getUnoCards'

import {
  getUnoPlayer,
  getUnoPlayers,
} from '../../utils/PlayerSerializer/getUnoPlayers'
import useGameHostState from './useGameHostState'
import { useRef } from 'react'
import { Game } from 'uno-engine'
import { GameEngineContextType } from '../../types/types'
import useHostListener from './useHostListener'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  // !Important: gameRef is only available on HOST, do not use on client
  const gameRef = useRef<Game | null>(null)

  const {
    requestUpdate,
    currentPlayer,
    nextPlayer,
    cardsInDeck,
    cardsOnPile,
    unoPlayers,
    playingDirection,
  } = useGameHostState(gameRef)

  useHostListener(gameRef, requestUpdate)

  const gameState: GameEngineContextType = {
    currentPlayer: currentPlayer && getUnoPlayer(currentPlayer),
    nextPlayer: nextPlayer && getUnoPlayer(nextPlayer),
    cardsInDeck: getUnoCards(cardsInDeck),
    cardsOnPile: getUnoCards(cardsOnPile),
    players: getUnoPlayers(unoPlayers),
    playingDirection,
  }

  // console.log('gameState', gameState)

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
