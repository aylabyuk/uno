import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import { Vector3 } from 'three'

const PlayerHand: React.FC = () => {
  const { game } = useGameEngine()
  const player = me()

  const myPlayer = game?.getPlayer(player.id)

  if (!game) return

  return (
    <group>
      {myPlayer?.hand
        .sort((a, b) => {
          // Sort by whether the card is wild, putting wild cards first
          if (a.isWildCard() && !b.isWildCard()) return -1
          if (!a.isWildCard() && b.isWildCard()) return 1

          // If both are wild or both are non-wild, then sort by color
          if (a.color !== b.color) return a.color - b.color

          // If color is the same, sort by value
          return a.value - b.value
        })
        .map((card, index) => {
          const offset = 1.5 // Adjust for spacing/overlap between cards
          const totalWidth = (myPlayer.hand.length - 1) * offset // Total width of the hand
          const x = index * offset - totalWidth / 2 // Center the hand around x = 0

          const yPosition = card.matches(game.discardedCard) ? 2.2 : 2 // Adjust y only for matching card
          const zPosition = card.matches(game.discardedCard)
            ? (index - 32) / 100 + 14
            : index / 100 + 14
          const position = new Vector3(x, yPosition, zPosition)

          return (
            <Card
              key={card.id}
              cardData={card}
              position={position} // Centered along the X-axis
              rotation={[-45, 0, 0]} // Face directly toward the camera
            />
          )
        })}
    </group>
  )
}

export default PlayerHand
