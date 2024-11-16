import React, { useEffect, useState, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Card } from 'uno-engine'

import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'
import Placeholder from '../Card/Placeholder'
import useGradualReveal from '../../hooks/useGradualReveal'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { CardLocation } from '../../types/types'

interface PlayerHandProps {
  isOpponent: boolean
  sortedCards: Card[]
  isCurrentPlayer: boolean
  discardedCard: Card
  location: CardLocation
}

const PlayerHand: React.FC<PlayerHandProps> = ({
  isOpponent,
  sortedCards,
  isCurrentPlayer,
  discardedCard,
}) => {
  const {
    cardsOnPile,
    playerActions: { play },
  } = useGameEngine()
  const [isReady, setIsReady] = useState(false)

  const prevHandRef = useRef(sortedCards)

  const visibleCount = useGradualReveal(sortedCards.length, 100)

  const [temporaryOffsets, setTemporaryOffsets] = useState<number[]>([])
  const [temporaryRotations, setTemporaryRotations] = useState<number[]>([])

  useEffect(() => {
    if (sortedCards.length > prevHandRef.current.length) {
      const newCardIndex = sortedCards.findIndex(card =>
        prevHandRef.current.every(prevCard => prevCard.id !== card.id),
      )

      if (newCardIndex !== -1) {
        const falloff = 0
        const maxOffset = 2.5
        const maxRotation = 0.15 // Maximum rotation for immediate neighbors

        // Calculate offsets and rotations for all cards based on distance from the new card
        const newOffsets = sortedCards.map((_, index) => {
          const distance = Math.abs(index - newCardIndex)
          if (distance === 0) return 0
          return (
            maxOffset *
            Math.exp(-distance * falloff) *
            (index < newCardIndex ? -1 : 1)
          )
        })

        const newRotations = sortedCards.map((_, index) => {
          const distance = Math.abs(index - newCardIndex)
          return maxRotation * Math.exp(-distance * falloff) * -1
        })

        setTemporaryOffsets(newOffsets)
        setTemporaryRotations(newRotations)

        const timeoutId = setTimeout(() => {
          setTemporaryOffsets([])
          setTemporaryRotations([])
          prevHandRef.current = sortedCards
        }, 500)
        return () => clearTimeout(timeoutId)
      }
    } else {
      prevHandRef.current = sortedCards
    }
  }, [sortedCards])

  const get = useThree(state => state.get)

  // check if pile is done animating to correct position
  // if yes we set isReady to true
  useFrame(() => {
    if (!cardsOnPile.length || isReady) return

    const pileCard = cardsOnPile[cardsOnPile.length - 1]

    const pile = get().scene.children.find(
      child => child.name === `card_${pileCard.id}`,
    )

    if (pile && pile.userData.isOnRest && pile.userData.location === 'pile') {
      setIsReady(true)
    }
  })

  return (
    <>
      {sortedCards
        .slice(0, isReady ? sortedCards.length : visibleCount)
        .map((card, index) => {
          const baseSpacing = isReady ? 1.5 : 3
          const totalWidth =
            (isReady ? sortedCards.length - 1 : visibleCount - 1) * baseSpacing
          const x =
            index * baseSpacing -
            totalWidth / 2 +
            (temporaryOffsets[index] || 0)

          const isMatched =
            isReady &&
            !isOpponent &&
            card.matches(discardedCard) &&
            isCurrentPlayer

          return (
            <Placeholder
              key={card.id}
              cardData={card}
              location="player"
              position={[
                x,
                index / 100 + (isMatched ? 0.5 : 0),
                isMatched ? -0.52 : 0,
              ]}
              rotation={[
                Math.PI / 4.1,
                0,
                temporaryRotations[index] || 0, // Apply z-axis rotation
              ]}
              onClick={e => {
                e.stopPropagation()
                if (isOpponent || !isCurrentPlayer) return

                play(card)
              }}
            />
          )
        })}
    </>
  )
}

export default PlayerHand
