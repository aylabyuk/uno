import { Card } from 'uno-engine'
import { SerializedCard } from '../../types/types'

const serializedCard = (card: Card): SerializedCard => {
  return {
    _id: card.id,
    _color: card.color,
    _value: card.value,
  }
}

const serializedCards = (cards: Card[]): SerializedCard[] => {
  return cards.map(serializedCard)
}

export { serializedCard, serializedCards }
