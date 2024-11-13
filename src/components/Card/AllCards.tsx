import React, { useState } from 'react'
import { Card as UnoCard } from 'uno-engine'

import Card from './Card'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

const AllCards: React.FC = () => {
  const { cardsInDeck } = useGameEngine()
  const [allCards] = useState<UnoCard[]>(cardsInDeck)

  return allCards.map((card, index) => (
    <Card
      key={card.id}
      cardData={card}
      position={[0, index * 0.008, 0]}
      rotation={[0, 0, 0]}
    />
  ))
}

export default AllCards
