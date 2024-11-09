import React from 'react'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import { Vector3 } from 'three'
import sortCards from '../../utils/sortCards'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

const PlayerHand: React.FC = () => {
  const { game } = useGameEngine()
  const myName = me().getProfile().name

  const myPlayer = game?.getPlayer(myName)
  const isCurrentPlayer = game?.currentPlayer.name === myName

  if (!game) return

  return (
    <group>
      {myPlayer?.hand.sort(sortCards).map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (myPlayer.hand.length - 1) * offset // Total width of the hand
        const x = index * offset - totalWidth / 2 // Center the hand around x = 0

        const shouldShowMatches =
          card.matches(game.discardedCard) && isCurrentPlayer

        // Define position if matches
        const yPosition = shouldShowMatches ? 2.2 : 2 // Adjust y only for matching card
        const zPosition = shouldShowMatches
          ? (index - 32) / 100 + 14
          : index / 100 + 14
        const position = new Vector3(x, yPosition, zPosition)

        return (
          <Card
            key={card.id}
            cardData={card}
            position={position} // Centered along the X-axis
            rotation={[-45, 0, 0]} // Face directly toward the camera
            onClick={() => {
              if (!isCurrentPlayer) return

              game.play(card)
            }}
          />
        )
      })}
    </group>
  )
}

export default PlayerHand
