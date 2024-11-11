import React, { useMemo } from 'react'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import sortCards from '../../utils/sortCards'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'

const PlayerHand: React.FC = () => {
  const { cardsOnPile, players, currentPlayer } = useGameEngine()
  const { play } = usePlayerActions()

  const myName = me().getProfile().name

  const myPlayer = players.find(player => player.name === myName)
  const isCurrentPlayer = currentPlayer?.name === myName
  const discardedCard = cardsOnPile[cardsOnPile.length - 1]

  const cards = useMemo(() => myPlayer?.hand.sort(sortCards) || [], [myPlayer])

  return (
    <group position={[0, 3, 11]} rotation={[Math.PI / 4, 0, 0]}>
      {cards.map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (cards.length - 1) * offset // Total width of the hand
        const x = index * offset - totalWidth / 2 // Center the hand around x = 0

        const isMatched = card.matches(discardedCard) && isCurrentPlayer

        return (
          <Card
            key={card.id}
            rigidBodyType="fixed"
            cardData={card}
            position={[x, index / 100, isMatched ? -1 : 0]} // Centered along the X-axis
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
