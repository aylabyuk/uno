import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

const JumpingArrow: React.FC = () => {
  const { isCurrentPlayer } = useGameEngine()

  const arrowRef = useRef<Mesh>(null)

  // Animation state
  useFrame(({ clock }) => {
    if (arrowRef.current) {
      // Use sine wave for smooth up-and-down motion
      const time = clock.getElapsedTime()
      arrowRef.current.position.y = 2 + Math.sin(time * 10) * 0.2 // Adjust amplitude and speed
    }
  })

  if (!isCurrentPlayer) return null

  return (
    <mesh ref={arrowRef} position={[0, 0, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.5, 1, 32]} />
      <meshStandardMaterial color="#1dd1a1" />
    </mesh>
  )
}

export default JumpingArrow
