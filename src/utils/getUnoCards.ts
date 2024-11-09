import { Card } from 'uno-engine'
import { SerializedCard } from '../types/types'

const getUnoCard = (serializedCard: SerializedCard): Card => {
  return new Card(serializedCard.value, serializedCard.color, serializedCard.id)
}

const getUnoCards = (serializedCards: SerializedCard[]): Card[] => {
  return serializedCards.map(serializedCard => getUnoCard(serializedCard))
}

export { getUnoCard, getUnoCards }
