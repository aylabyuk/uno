import { RoundedBox } from '@react-three/drei'
import { a, useSpring } from '@react-spring/three'
import { ColorSet } from '../../types/types'
import { useRef, useState } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'

interface HoverableBoxProps {
  position: [number, number, number]
  color: ColorSet
  onSelect: (colorName: Color) => void
}

const HoverableColor: React.FC<HoverableBoxProps> = ({
  position,
  color,
  onSelect,
}) => {
  const [hovered, setHovered] = useState(false)
  const meshRef = useRef<THREE.Mesh>(null)
  const { gl } = useThree()

  // Spring for enter animation and hover scaling
  const { scale, animatedPosition } = useSpring({
    scale: hovered ? 1.2 : 1,
    animatedPosition: position,
    from: {
      scale: 0,
      animatedPosition: [position[0], position[1] - 2, position[2]],
    },
    config: { tension: 170, friction: 26 },
  })

  return (
    <a.mesh
      scale={scale}
      position={animatedPosition}
      onPointerOver={() => {
        setHovered(true)
        gl.domElement.style.cursor = 'pointer' // Change cursor to pointer
      }}
      onPointerOut={() => {
        setHovered(false)
        gl.domElement.style.cursor = 'default' // Reset cursor to default
      }}
      onClick={() => onSelect(color.name)}
      ref={meshRef}
    >
      <RoundedBox
        args={[1, 1, 1]} // Box dimensions
        radius={0.5} // Corner radius
        smoothness={20} // Smoothness of the corners
      >
        <meshStandardMaterial color={color.value} />
      </RoundedBox>
    </a.mesh>
  )
}

export default HoverableColor
