import { Card } from 'uno-engine'

const sortCards = (card1: Card, card2: Card): number => {
  // Sort by whether the card is wild, putting wild cards first
  if (card1.isWildCard() && !card2.isWildCard()) return -1
  if (!card1.isWildCard() && card2.isWildCard()) return 1

  // If both are wild or both are non-wild, then sort by color
  if (card1.color !== card2.color) return card1.color - card2.color

  // If color is the same, sort by value
  return card1.value - card2.value
}

export default sortCards
