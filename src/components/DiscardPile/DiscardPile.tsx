import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import Card from '../Card/Card'
import { RigidBody } from '@react-three/rapier'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()

  return (
    <RigidBody type="dynamic" position={new Vector3(0, 0.25, 0)}>
      {cardsOnPile.reverse().map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          rigidBodyType="fixed"
          position={new Vector3(0, index / 100, 0)}
        />
      ))}
    </RigidBody>
  )
}

export default DiscardPile
