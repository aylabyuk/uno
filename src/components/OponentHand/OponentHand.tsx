import React, { useMemo } from 'react'
import Card from '../Card/Card'
import { Euler, Vector3 } from 'three'
import { PlayerPosition, UnoPlayer } from '../../types/types'
import sortCards from '../../utils/sortCards'

interface OpponentHandProps {
  playerPos: PlayerPosition
  player?: UnoPlayer
}

const OponentHand: React.FC<OpponentHandProps> = ({ playerPos, player }) => {
  let groupRotation = new Euler(0, 0, 0)
  let groupPosition = new Vector3(0, 0, 0)

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(0, Math.PI / 2, 0)
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(0, Math.PI, 0)
    groupPosition = new Vector3(0, 0, 0)
  }

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(0, -Math.PI / 2, 0)
  }

  const cards = useMemo(
    () => player?.hand.sort(sortCards).reverse() || [],
    [player?.hand],
  )

  return (
    <group position={groupPosition} rotation={groupRotation}>
      {cards.map((card, index) => {
        const offset = 1.5 // Adjust for spacing/overlap between cards
        const totalWidth = (cards.length - 1) * offset // Total width of the hand
        let x = 0
        let y = 0

        let position = new Vector3(0, 0, 0)

        x = index * offset - totalWidth / 2 // Center the hand around x = 0
        y = -0.22 // surface of table
        position = new Vector3(x, index / 100 - y, index / 200 - 10) // Centered along the X-axis

        return (
          <Card
            key={card.id}
            cardData={card}
            // position={position}
            rigidBodyType="fixed"
          />
        )
      })}
    </group>
  )
}

export default OponentHand
