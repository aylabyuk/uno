import React from 'react'
import { Euler, Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Card from '../Card/Card'

const Deck: React.FC = () => {
  const { cardsInDeck } = useGameEngine()

  return (
    <group
      position={new Vector3(-5, 0.22, -6)}
      rotation={new Euler(0, Math.PI / 2.8, 0)}
    >
      {cardsInDeck.map((card, index) => (
        <Card
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
          rotation={new Euler(-Math.PI / 2, Math.PI, 0)}
        />
      ))}
    </group>
  )
}

export default Deck
