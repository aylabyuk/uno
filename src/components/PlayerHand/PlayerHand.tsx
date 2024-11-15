import React, { useEffect, useMemo, useState, useRef } from 'react'
import { me } from 'playroomkit'
import sortCards from '../../utils/sortCards'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'
import Placeholder from '../Card/Placeholder'
import useGradualReveal from '../../hooks/useGradualReveal'
import { useFrame, useThree } from '@react-three/fiber'

const PlayerHand: React.FC = () => {
  const { cardsOnPile, players, currentPlayer } = useGameEngine()
  const { play } = usePlayerActions()

  const myName = me().getProfile().name
  const myPlayer = players.find(player => player.name === myName)
  const isCurrentPlayer = currentPlayer?.name === myName
  const discardedCard = cardsOnPile[cardsOnPile.length - 1]
  const [isReady, setIsReady] = useState(false)

  const sortedCards = useMemo(
    () => [...(myPlayer?.hand || [])].sort(sortCards),
    [myPlayer],
  )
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
          return (
            maxRotation *
            Math.exp(-distance * falloff) *
            (index < newCardIndex ? -1 : 1)
          )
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

  // check if last card is done animating to correct position
  // if yes we set isReady to true
  useFrame(() => {
    if (!sortedCards.length && !isReady) return

    const lastCard = get().scene.children.find(
      child => child.name === `card_${sortedCards[sortedCards.length - 1].id}`,
    )

    if (lastCard && lastCard?.position.x >= 9) {
      setIsReady(true)
    }
  })

  return (
    <group position={[0, 3, 11]} rotation={[0, 0, 0]}>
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
            isReady && card.matches(discardedCard) && isCurrentPlayer

          return (
            <Placeholder
              key={card.id}
              cardData={card}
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
                play(card)
              }}
            />
          )
        })}
    </group>
  )
}

export default PlayerHand
