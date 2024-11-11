import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import Card from '../Card/Card'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()

  return (
    <group position={new Vector3(0, 0.25, 0)}>
      {cardsOnPile.reverse().map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          rigidBodyType="dynamic"
          position={[0, index * 0.008, 0]}
        />
      ))}
    </group>
  )
}

export default DiscardPile
