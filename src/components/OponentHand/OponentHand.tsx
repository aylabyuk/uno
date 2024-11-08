import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import Card from '../Card/Card'

interface OpponentHandProps {
  position: 'left' | 'right' | 'middle'
}

const OponentHand: React.FC<OpponentHandProps> = () => {
  const { game } = useGameEngine()
  const player = me()

  const myPlayer = game?.getPlayer(player.id)

  return (
    <group>
      {myPlayer?.hand.reverse().map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (myPlayer.hand.length - 1) * offset // Total width of the hand
        const x = index * offset - totalWidth / 2 // Center the hand around x = 0
        return (
          <Card
            key={index}
            cardData={card}
            scale={2}
            position={[x, 2, index / 80 - 10]} // Centered along the X-axis
            rotation={[2, 0, 0]} // Face down
          />
        )
      })}
    </group>
  )
}

export default OponentHand
