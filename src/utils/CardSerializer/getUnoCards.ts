import { Card } from 'uno-engine'
import { SerializedCard } from '../../types/types'

const getUnoCard = (serializedCard: SerializedCard): Card => {
  return new Card(
    serializedCard._value,
    serializedCard._color,
    serializedCard._id,
  )
}

const getUnoCards = (serializedCards: SerializedCard[]): Card[] => {
  return serializedCards.map(getUnoCard)
}

export { getUnoCard, getUnoCards }
