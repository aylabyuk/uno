import React, { useState } from 'react'
import { Card as UnoCard } from 'uno-engine'

import Card from './Card'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

const AllCards: React.FC = () => {
  const { cardsInDeck } = useGameEngine()
  const [allCards] = useState<UnoCard[]>(cardsInDeck)

  return allCards.map(card => <Card key={card.id} cardData={card} />)
}

export default AllCards
