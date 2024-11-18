import { Group } from 'three'
import { Card, Color } from 'uno-engine'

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

export type SerializedPlayer = {
  name: string
  hand: SerializedCard[]
}

export type UnoPlayer = {
  name: string
  hand: Card[]
}

export type GameEngineContextType = {
  currentPlayer?: UnoPlayer | null
  cardsInDeck: Card[]
  cardsOnPile: Card[]
  playingDirection: GameDirection
  players: UnoPlayer[]
  playerActions: PlayerActions
  isCurrentPlayer: boolean
  startGame: () => void
}

export type CardRegistry = {
  [cardId: string]: Group
}

export type CardRegistryContextType = {
  registry: CardRegistry
  addToRegistry: (id: string, card: Group) => void
  removeFromRegistry: (id: string) => void
}

export type PlayerActionType =
  | { type: 'play'; card: SerializedCard }
  | { type: 'playWild'; card: SerializedCard; color: Color }
  | { type: 'idle' | 'pass' | 'draw' }

export type PlayerActions = {
  draw: () => void
  play: (card: Card) => void
  playWild: (card: Card, color: Color) => void
  pass: () => void
}

export interface SerializedGame {
  _players: SerializedPlayer[]
  drawn: boolean
  drawPile: {
    shuffle: {
      cards: SerializedCard[]
    }
  }
  discardPile: SerializedCard[]
  direction: number
  _discardedCard: SerializedCard
  _currentPlayer?: SerializedPlayer
}

export type CardLocation =
  | 'unknown'
  | 'player'
  | 'opponentLeft'
  | 'opponentMiddle'
  | 'opponentRight'
  | 'deck'
  | 'pile'

export interface ColorSet {
  name: Color
  value: string
}
