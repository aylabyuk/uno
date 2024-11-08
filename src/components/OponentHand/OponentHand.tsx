import React from 'react'
import Card from '../Card/Card'
import { Euler, Vector3 } from 'three'
import { Player } from 'uno-engine/dist/src/player'

export enum PlayerPosition {
  Left = 0,
  Right = 1,
  Middle = 2,
}

interface OpponentHandProps {
  playerPos: PlayerPosition
  player?: Player
}

const OponentHand: React.FC<OpponentHandProps> = ({ playerPos, player }) => {
  let groupRotation = new Euler(0, 0, 0)

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(0, -Math.PI / 2, 0)
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(0, 0, 0)
  }

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(0, Math.PI / 2, 0)
  }

  return (
    <group position={new Vector3(0, 0.2, 0)} rotation={groupRotation}>
      {player?.hand.reverse().map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (player.hand.length - 1) * offset // Total width of the hand
        let x = 0
        let y = 0

        let position = new Vector3(0, 0, 0)

        x = index * offset - totalWidth / 2 // Center the hand around x = 0
        y = -0.22 // surface of table
        position = new Vector3(x, index / 100 - y, index / 222 - 10) // Centered along the X-axis

        return (
          <Card
            key={index}
            cardData={card}
            scale={2}
            position={position}
            rotation={new Euler(Math.PI / -3, Math.PI, 0)}
          />
        )
      })}
    </group>
  )
}

export default OponentHand
