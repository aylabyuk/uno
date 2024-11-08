import { Card } from 'uno-engine'

export interface CardWithUID extends Card {
  id: string
}

export enum PlayerPosition {
  Left = 0,
  Right = 1,
  Middle = 2,
}
