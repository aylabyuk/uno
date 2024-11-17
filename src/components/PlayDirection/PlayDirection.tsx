import React, { useRef, useEffect, useState } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { degToRad } from 'three/src/math/MathUtils.js'
import { useFrame } from '@react-three/fiber'
import { GameDirection } from '../../types/types'
import { COLOR_SET } from '../../constants/constants'
import * as THREE from 'three'

const PlayDirection: React.FC = () => {
  const { playingDirection, cardsOnPile } = useGameEngine()
  const [ringColor, setRingColor] = useState<string>('')
  const ringRef = useRef<THREE.Mesh>(null)

  useEffect(() => {
    const pile = cardsOnPile[cardsOnPile.length - 1]
    const color = COLOR_SET.find(c => c.name === pile?.color)?.value
    if (!color) return

    setRingColor(color)
  }, [cardsOnPile])

  useEffect(() => {
    if (!ringRef.current) return

    // Set initial rotation based on playingDirection, ensuring arrowhead points forward
    ringRef.current.rotation.z =
      playingDirection === GameDirection.CLOCKWISE ? 0 : Math.PI
  }, [playingDirection])

  useFrame(() => {
    if (!ringRef.current) return

    // Adjust rotation speed and direction as needed
    const rotationSpeed = 0.05 // Adjust as needed
    ringRef.current.rotation.z +=
      playingDirection === GameDirection.CLOCKWISE
        ? rotationSpeed
        : -rotationSpeed
  })

  if (!cardsOnPile.length || !ringColor) return null

  return (
    <mesh>
      <mesh
        ref={ringRef}
        position={[0, 0.3, 0]}
        rotation={[degToRad(270), 0, 0]}
      >
        <ringGeometry args={[4, 4.2, 30, 30, 0, degToRad(200)]} />
        <meshBasicMaterial color={ringColor} />
      </mesh>
    </mesh>
  )
}

export default PlayDirection
