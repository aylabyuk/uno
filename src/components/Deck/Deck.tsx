import React from 'react'
import { Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Placeholder from '../Card/Placeholder'
import useGradualReveal from '../../hooks/useGradualReveal'

const Deck: React.FC = () => {
  const { cardsInDeck } = useGameEngine()
  const cardsToShow = useGradualReveal(cardsInDeck.length || 0, 0.5)

  return (
    <group position={new Vector3(-5, 0.005, -6)}>
      {cardsInDeck.slice(0, cardsToShow).map((card, index) => (
        <Placeholder
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
          rotation={[Math.PI, 2.26, 0]}
        />
      ))}
    </group>
  )
}

export default Deck
