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
  const ringRef1 = useRef<THREE.Mesh>(null)
  const ringRef2 = useRef<THREE.Mesh>(null)

  useEffect(() => {
    const pile = cardsOnPile[cardsOnPile.length - 1]
    const color = COLOR_SET.find(c => c.name === pile?.color)?.value
    if (!color) return

    setRingColor(color)
  }, [cardsOnPile])

  useFrame((_, delta) => {
    if (!ringRef1.current || !ringRef2.current) return

    const rotationSpeed = delta * 1 // Adjust speed if needed

    ringRef1.current.rotation.z +=
      playingDirection === GameDirection.CLOCKWISE
        ? rotationSpeed
        : -rotationSpeed

    ringRef2.current.rotation.z +=
      playingDirection === GameDirection.CLOCKWISE
        ? rotationSpeed
        : -rotationSpeed
  })

  if (!cardsOnPile.length || !ringColor) return null

  return (
    <>
      {/* First Ring */}
      <mesh
        ref={ringRef1}
        position={[0, 0.3, 0]}
        rotation={[degToRad(270), 0, 0]}
      >
        <ringGeometry args={[4, 4.2, 30, 30, 0, degToRad(160)]} />
        <meshBasicMaterial color={ringColor} />
      </mesh>

      {/* Second Ring (Opposite Side) */}
      <mesh
        ref={ringRef2}
        position={[0, 0.3, 0]}
        rotation={[degToRad(270), 0, Math.PI]} // Offset to face the opposite direction
      >
        <ringGeometry args={[4, 4.2, 30, 30, 0, degToRad(160)]} />
        <meshBasicMaterial color={ringColor} />
      </mesh>
    </>
  )
}

export default PlayDirection
