import React, { useMemo } from 'react'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import { Vector3 } from 'three'
import sortCards from '../../utils/sortCards'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { button, useControls } from 'leva'
import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'

const PlayerHand: React.FC = () => {
  const { cardsOnPile, players, currentPlayer } = useGameEngine()
  const { draw, pass, play } = usePlayerActions()

  useControls({
    draw: button(() => draw(), {
      disabled: currentPlayer?.name !== me().getProfile().name,
    }),
    pass: button(() => pass(), {
      disabled: currentPlayer?.name !== me().getProfile().name,
    }),
  })

  const myName = me().getProfile().name

  const myPlayer = players.find(player => player.name === myName)
  const isCurrentPlayer = currentPlayer?.name === myName
  const discardedCard = cardsOnPile[cardsOnPile.length - 1]

  const cards = useMemo(() => myPlayer?.hand.sort(sortCards) || [], [myPlayer])

  return (
    <group>
      {cards.map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (cards.length - 1) * offset // Total width of the hand
        const x = index * offset - totalWidth / 2 // Center the hand around x = 0

        const shouldShowMatches = card.matches(discardedCard) && isCurrentPlayer

        // Define position if matches
        const yPosition = shouldShowMatches ? 2.2 : 2 // Adjust y only for matching card
        const zPosition = shouldShowMatches
          ? (index - 32) / 100 + 14
          : index / 100 + 14
        const position = new Vector3(x, yPosition, zPosition)

        return (
          <Card
            key={card.id}
            isOnHand
            cardData={card}
            position={position} // Centered along the X-axis
            rotation={[-45, 0, 0]} // Face directly toward the camera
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
