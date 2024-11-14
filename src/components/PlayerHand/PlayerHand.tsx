import React, { useEffect, useMemo, useState } from 'react'
import { me } from 'playroomkit'
import sortCards from '../../utils/sortCards'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'
import Placeholder from '../Card/Placeholder'
import useGradualReveal from '../../hooks/useGradualReveal'
import usePositioningControls from '../../hooks/usePositioningControls'

const PlayerHand: React.FC = () => {
  const p = usePositioningControls('playerhand')

  const [isReady, setIsReady] = useState(false)
  const { cardsOnPile, players, currentPlayer } = useGameEngine()
  const { play } = usePlayerActions()

  const myName = me().getProfile().name
  const myPlayer = players.find(player => player.name === myName)
  const isCurrentPlayer = currentPlayer?.name === myName
  const discardedCard = cardsOnPile[cardsOnPile.length - 1]

  const sortedCards = useMemo(
    () => [...(myPlayer?.hand || [])].sort(sortCards),
    [myPlayer],
  )

  const visibleCardInitial = useGradualReveal(myPlayer?.hand.length || 0, 2)

  useEffect(() => {
    if (isReady) return

    if (myPlayer?.hand.length || 0 >= 7) {
      setTimeout(() => {
        setIsReady(true)
      }, 1000)
    }
  }, [isReady, myPlayer?.hand])

  if (!isReady) {
    return (
      <group position={[0, 3, 8]}>
        {myPlayer?.hand
          .slice(0, visibleCardInitial)
          .map((card, index) => (
            <Placeholder
              key={card.id}
              cardData={card}
              position={[0, -index * 0.1, 0]}
              rotation={[0.71, 0, 0]}
            />
          ))}
      </group>
    )
  }

  return (
    <group position={[0, 3, 11]}>
      {sortedCards.map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (sortedCards.length - 1) * offset // Total width of the hand
        const x = index * offset - totalWidth / 2 // Center the hand around x = 0

        const isMatched = card.matches(discardedCard) && isCurrentPlayer

        return (
          <Placeholder
            key={card.id}
            cardData={card}
            position={[
              x,
              index / 100 + (isMatched ? 1.094 : 0),
              isMatched ? -1.1 : 0,
            ]} // Centered along the X-axis
            rotation={[Math.PI / 4.1, 0, 0]}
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
