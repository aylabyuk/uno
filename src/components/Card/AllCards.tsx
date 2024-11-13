import React, { useState } from 'react'
import { Card as UnoCard } from 'uno-engine'

import Card from './Card'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

const AllCards: React.FC = () => {
  const { cardsInDeck } = useGameEngine()
  const [allCards] = useState<UnoCard[]>(cardsInDeck)

  return allCards.map(card => (
    <group key={`card_${card.id}`} position={[0, 0.29, 0]}>
      <Card cardData={card} position={[0, 2, 2]} rotation={[Math.PI, 0, 0]} />
    </group>
  ))
}

export default AllCards
