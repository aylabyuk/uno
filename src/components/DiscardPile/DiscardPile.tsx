import React, { useState, useEffect } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3 } from 'three'
import PlaceholderCard from '../Card/Placeholder'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    if (cardsOnPile.length > 0 && !showContent) {
      const timer = setTimeout(() => {
        setShowContent(true)
      }, 1500)

      return () => clearTimeout(timer)
    }
  }, [cardsOnPile, showContent])

  if (!showContent) {
    return null
  }

  return (
    <group position={new Vector3(0, 0.25, 0)}>
      {cardsOnPile.reverse().map((card, index) => (
        <PlaceholderCard
          key={card.id}
          cardData={card}
          position={[0, index * 0.008, 0]}
          location="pile"
        />
      ))}
    </group>
  )
}

export default DiscardPile
