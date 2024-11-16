import React, { useState, useEffect, useRef } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Vector3, Euler } from 'three'
import PlaceholderCard from '../Card/Placeholder'

const DiscardPile: React.FC = () => {
  const { cardsOnPile } = useGameEngine()
  const [showContent, setShowContent] = useState(false)
  const rotationsRef = useRef<Map<string, Euler>>(new Map())
  const positionsRef = useRef<Map<string, Vector3>>(new Map())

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
      {cardsOnPile.reverse().map((card, index) => {
        const isLast = cardsOnPile.length - 1 === index

        // Retrieve or assign a random rotation for this card
        if (!rotationsRef.current.has(card.id)) {
          const randomRotation = new Euler(0, Math.random() * 0.2 - 0.1, 0)
          rotationsRef.current.set(card.id, randomRotation)
        }
        const rotation = rotationsRef.current.get(card.id)!

        // Retrieve or assign a random position for this card
        if (!positionsRef.current.has(card.id)) {
          const randomPosition = new Vector3(
            Math.random() * 0.1 - 0.05, // Random x offset
            0, // y remains unchanged
            Math.random() * 0.1 - 0.05, // Random z offset
          )
          positionsRef.current.set(card.id, randomPosition)
        }
        const position = positionsRef.current.get(card.id)!
        const positionY = index * 0.008

        return (
          <PlaceholderCard
            key={card.id}
            cardData={card}
            position={[
              position.x, // Apply random x
              isLast ? positionY + 0.6 : index * 0.008, // y stays calculated
              isLast ? position.z - 0.3 : position.x, // Apply random z
            ]}
            rotation={[rotation.x, rotation.y, rotation.z]}
            location="pile"
          />
        )
      })}
    </group>
  )
}

export default DiscardPile
