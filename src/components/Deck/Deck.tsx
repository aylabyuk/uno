import React from 'react'
import { Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Card from '../Card/Card'

const Deck: React.FC = () => {
  const { cardsInDeck } = useGameEngine()

  return (
    <group
      position={new Vector3(-5, 1.2, -6)}
      rotation={[0, Math.PI / 4, Math.PI]}
    >
      {cardsInDeck.map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          position={[0, index * 0.01, 0]}
          rigidBodyType="dynamic"
        />
      ))}
    </group>
  )
}

export default Deck
