import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import { Euler, Vector3 } from 'three'

export enum PlayerPosition {
  Left = 'left',
  Right = 'right',
  Middle = 'middle',
}

interface OpponentHandProps {
  playerPos: PlayerPosition
}

const OponentHand: React.FC<OpponentHandProps> = ({ playerPos }) => {
  const { game } = useGameEngine()
  const player = me()

  const myPlayer = game?.getPlayer(player.id)

  let groupRotation = new Euler(0, 0, 0)

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(0, Math.PI / 2, 0)
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(0, 0, 0)
  }

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(0, -Math.PI / 2, 0)
  }

  return (
    <group position={new Vector3(0, 0.2, 0)} rotation={groupRotation}>
      {myPlayer?.hand.reverse().map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (myPlayer.hand.length - 1) * offset // Total width of the hand
        let x = 0
        let y = 0

        let rotation = new Euler(0, 0, 0)
        let position = new Vector3(0, 0, 0)

        x = index * offset - totalWidth / 2 // Center the hand around x = 0
        y = -0.22 // surface of table
        position = new Vector3(x, index / 100 - y, index / 222 - 10) // Centered along the X-axis
        rotation = new Euler(1.57, 0, 0) // Face down

        return (
          <Card
            key={index}
            cardData={card}
            scale={2}
            position={position}
            rotation={rotation}
          />
        )
      })}
    </group>
  )
}

export default OponentHand
