import React, { useMemo, useRef } from 'react'
import { Euler, Vector3 } from 'three'
import { PlayerPosition, UnoPlayer } from '../../types/types'
import sortCards from '../../utils/sortCards'
import Placeholder from '../Card/Placeholder'

import { useFrame } from '@react-three/fiber'
import usePositioningControls from '../../hooks/usePositioningControls'

interface OpponentHandProps {
  playerPos: PlayerPosition
  player?: UnoPlayer
}

const OponentHand: React.FC<OpponentHandProps> = ({ playerPos, player }) => {
  const groupRef = useRef()

  const a = usePositioningControls('opponent')

  let groupRotation = new Euler(0, 0, 0)
  let groupPosition = new Vector3(0, 0, 0)

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(4.71, Math.PI * 1.2, Math.PI / 2)
    groupPosition = new Vector3(12, 2, 0)
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(4, Math.PI / 1, 0)
    groupPosition = new Vector3(0, 2, -12)
  }

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(4.71, -Math.PI * 1.2, -Math.PI / 2)
    groupPosition = new Vector3(-12, 2, 0)
  }

  const cards = useMemo(
    () => player?.hand.sort(sortCards).reverse() || [],
    [player?.hand],
  )

  useFrame(() => {
    groupRef.current.rotation.x = groupRotation.x
    groupRef.current.rotation.y = groupRotation.y
    groupRef.current.rotation.z = groupRotation.z
  })

  return (
    <>
      <group ref={groupRef} position={groupPosition} rotation={groupRotation}>
        {cards.map((card, index) => {
          const offset = 1.5
          const totalWidth = (cards.length - 1) * offset
          const x = index * offset - totalWidth / 2

          return (
            <Placeholder
              key={card.id}
              cardData={card}
              position={[x, index / 100, 0]} // Centered along the X-axis
              rotation={[a.x, a.y, a.z]}
            />
          )
        })}
      </group>
    </>
  )
}

export default OponentHand
