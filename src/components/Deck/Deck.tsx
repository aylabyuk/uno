import React, { useState } from 'react'
import { Euler, Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Card from '../Card/Card'
import { RigidBody } from '@react-three/rapier'
import { Box } from '@react-three/drei'

const Deck: React.FC = () => {
  const [showCards, setShowCards] = useState(false)
  const { cardsInDeck } = useGameEngine()

  return (
    <group
      position={new Vector3(-5, 1, -6)}
      rotation={new Euler(Math.PI / 2, 0, -0.5)}
    >
      {showCards &&
        cardsInDeck.map((card, index) => (
          <Card
            rigidBodyType="dynamic"
            key={card.id}
            cardData={card}
            position={[0, 0, index * 0.008]}
            rotation={new Euler(Math.PI / 2, Math.PI, 0)}
          />
        ))}

      <RigidBody
        position={[0, 0, 0.009]}
        onCollisionEnter={() => setShowCards(true)}
      >
        <Box args={[3, 4, 0.05]}>
          <meshStandardMaterial color="royalblue" opacity={0} transparent />
        </Box>
      </RigidBody>
    </group>
  )
}

export default Deck
