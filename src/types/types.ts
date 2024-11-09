import { PlayerState } from 'playroomkit'
import { Card } from 'uno-engine'
import { GameDirection } from 'uno-engine/dist/src/game-directions'

export enum PlayerPosition {
  Left = 0,
  Right = 1,
  Middle = 2,
}

export type SerializedCard = {
  id: string
  value: number
  color: number
}

export type GameEngineContextType = {
  currentPlayer: string
  nextPlayer: string
  cardsInDeck: Card[]
  cardsOnPile: Card[]
  playingDirection: GameDirection
  players: PlayerState[]
}
