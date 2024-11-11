import React from 'react'
import { Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Card from '../Card/Card'
import { useControls } from 'leva'

const Deck: React.FC = () => {
  const { x, y, z } = useControls({ x: -5, y: 1.0, z: -6 })

  const { cardsInDeck } = useGameEngine()

  return (
    <group position={new Vector3(x, y, z)} rotation={[0, Math.PI / 4, Math.PI]}>
      {cardsInDeck.map((card, index) => (
        <Card
          rigidBodyType="fixed"
          cardData={card}
          position={[0, index * 0.01, 0]}
        />
      ))}
    </group>
  )
}

export default Deck
