import React from 'react'
import { Euler, Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Placeholder from '../Card/Placeholder'
import { useControls } from 'leva'

const Deck: React.FC = () => {
  const { x, y, z } = useControls({ x: 0, y: 0, z: 0 })

  const { cardsInDeck } = useGameEngine()

  return (
    <group position={new Vector3(-5, 1.2, -6)} rotation={new Euler(x, y, z)}>
      {cardsInDeck.map((card, index) => (
        <Placeholder
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
          rotation={[0, 0, 0]}
        />
      ))}
    </group>
  )
}

export default Deck
