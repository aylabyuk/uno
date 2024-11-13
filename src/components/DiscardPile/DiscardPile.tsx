import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import Card from '../Card/Card'
import PlaceholderCard from '../Card/Placeholder'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()

  return (
    <group position={new Vector3(0, 0.25, 0)}>
      {cardsOnPile.reverse().map((card, index) => (
        <PlaceholderCard
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
        />
      ))}
    </group>
  )
}

export default DiscardPile
