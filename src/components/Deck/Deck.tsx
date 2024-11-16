import React from 'react'
import { Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Placeholder from '../Card/Placeholder'

const Deck: React.FC = () => {
  const { cardsInDeck } = useGameEngine()

  return (
    <group position={new Vector3(-5, 0.4, -6)}>
      {cardsInDeck.map((card, index) => (
        <Placeholder
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
          rotation={[Math.PI, 2.26, 0]}
          location="deck"
        />
      ))}
    </group>
  )
}

export default Deck
