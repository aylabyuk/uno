import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Euler, Vector3 } from 'three'
import Card from '../Card/Card'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()

  return (
    <group
      position={new Vector3(0, 0.2, 2)}
      rotation={new Euler(-Math.PI / 2, 0, 0)}
    >
      {cardsOnPile.reverse().map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          isOnHand={true}
          position={new Vector3(0, 0, index * 0.01)} // Stacking cards slightly offset
        />
      ))}
    </group>
  )
}

export default DiscardPile
