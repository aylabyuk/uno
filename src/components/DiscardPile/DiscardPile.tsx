import React, { useState } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import Card from '../Card/Card'
import { RigidBody } from '@react-three/rapier'
import { Box } from '@react-three/drei'

const DiscardPile: React.FC = () => {
  const [showCards, setShowCards] = useState(false)
  const { cardsOnPile } = useGameEngine()

  return (
    <group position={new Vector3(0, 0.25, 0)}>
      {showCards &&
        cardsOnPile
          .reverse()
          .map((card, index) => (
            <Card
              key={card.id}
              cardData={card}
              rigidBodyType="dynamic"
              position={[0, index * 0.008, -1]}
            />
          ))}

      <RigidBody
        position={[0, 1, -1]}
        rotation={[Math.PI / 2, 0, 0]}
        onCollisionEnter={() => setShowCards(true)}
      >
        <Box args={[3, 4, 0.05]}>
          <meshStandardMaterial color="royalblue" opacity={0} transparent />
        </Box>
      </RigidBody>
    </group>
  )
}

export default DiscardPile
