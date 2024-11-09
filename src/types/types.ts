import { PlayerState } from 'playroomkit'
import { Card } from 'uno-engine'
import { Player } from 'uno-engine/dist/src/player'

export enum PlayerPosition {
  Left = 0,
  Right = 1,
  Middle = 2,
}

export enum GameDirection {
  CLOCKWISE = 1,
  COUNTER_CLOCKWISE = 2,
}

export type SerializedCard = {
  _id: string
  _value: number
  _color: number
}

export type GameEngineContextType = {
  currentPlayer: Player | null
  nextPlayer: Player | null
  cardsInDeck: Card[]
  cardsOnPile: Card[]
  playingDirection: GameDirection
  players: PlayerState[]
}
