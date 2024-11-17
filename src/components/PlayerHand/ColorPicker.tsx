import React, { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'

import * as THREE from 'three'
import { Color } from 'uno-engine'
import { ColorSet } from '../../types/types'
import HoverableColor from './Hoverable'

interface ColorPickerProps {
  position: number[]
  onSelect: (colorName: Color) => void
}

const ColorPicker: React.FC<ColorPickerProps> = ({ position, onSelect }) => {
  const groupRef = useRef<THREE.Group>(null)
  const { camera } = useThree()

  useFrame(() => {
    if (groupRef.current) {
      // Make the group always face the camera
      groupRef.current.lookAt(camera.position)
    }
  })

  const gridPositions = [
    [-0.6, 0.6, 0], // Top-left
    [0.6, 0.6, 0], // Top-right
    [-0.6, -0.6, 0], // Bottom-left
    [0.6, -0.6, 0], // Bottom-right
  ]

  const colorSet: ColorSet[] = [
    { name: Color.RED, value: '#ED6981' },
    { name: Color.BLUE, value: '#2F80ED' },
    { name: Color.YELLOW, value: '#F2C94C' },
    { name: Color.GREEN, value: '#4AE396' },
  ]

  return (
    <group ref={groupRef} position={position}>
      {gridPositions.map(([x, y, z], index) => (
        <HoverableColor
          key={index}
          position={[x, y + 4, z - 2]}
          color={colorSet[index]}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

export default ColorPicker
