import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import Card from '../Card/Card'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()

  return (
    <group position={new Vector3(0, 0.5, 0)}>
      {cardsOnPile.reverse().map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          position={new Vector3(0, 0, index * 1)} // Stacking cards slightly offset
        />
      ))}
    </group>
  )
}

export default DiscardPile
