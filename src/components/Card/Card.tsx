import * as THREE from 'three'
import React, { useRef, useState } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { GLTF } from 'three-stdlib'
import { animated, useSpring } from '@react-spring/three'

import { Card as CardData } from 'uno-engine'
import getCardFilename from '../../utils/getCardFilename'
import useCardRegistry from '../../providers/CardRegistryProvider/useCardRegistry'
import { useFrame } from '@react-three/fiber'

type GLTFResult = GLTF & {
  nodes: {
    Plane: THREE.Mesh
    Plane_1: THREE.Mesh
    Plane_2: THREE.Mesh
  }
  materials: {
    Back: THREE.MeshStandardMaterial
    ['Card Side']: THREE.MeshStandardMaterial
    Front: THREE.MeshStandardMaterial
  }
}

interface CardProps extends React.ComponentProps<'group'> {
  cardData: CardData
}

const Card: React.FC<CardProps> = ({ cardData, ...props }) => {
  const [isOnRest, setIsOnRest] = useState(false)
  const [location, setLocation] = useState('')
  const { registry } = useCardRegistry()
  const cardRef = useRef<THREE.Group>(null)

  const { nodes, materials } = useGLTF('/models/uno-card.glb') as GLTFResult
  const texture = useTexture(`/cards/${getCardFilename(cardData)}.jpg`)

  texture.flipY = false

  // Initialize position and rotation in Euler format
  const initialPosition = cardRef.current?.getWorldPosition(new THREE.Vector3())
  const initialRotation = new THREE.Euler()
  cardRef.current?.getWorldQuaternion(new THREE.Quaternion())

  const [{ position, rotation }, api] = useSpring(() => ({
    position: initialPosition?.toArray(),
    rotation: [initialRotation.x, initialRotation.y, initialRotation.z],
    onRest: props => {
      if (props.finished) {
        setIsOnRest(true)
      }
    },
  }))

  useFrame(() => {
    const placeHolder = registry[cardData.id]

    if (placeHolder) {
      const targetPosition = placeHolder
        .getWorldPosition(new THREE.Vector3())
        .toArray()

      // Convert target quaternion to Euler angles
      const targetQuaternion = placeHolder.getWorldQuaternion(
        new THREE.Quaternion(),
      )
      const targetEulerRotation = new THREE.Euler().setFromQuaternion(
        targetQuaternion,
        'XYZ',
      )
      const targetRotation = [
        targetEulerRotation.x,
        targetEulerRotation.y,
        targetEulerRotation.z,
      ]

      setLocation(placeHolder.userData.location)

      api.start({
        position: targetPosition,
        rotation: targetRotation,
        // immediate: placeHolder.userData.location === 'deck',
      })
    }
  })

  return (
    <animated.group
      ref={cardRef}
      name={`card_${cardData.id}`}
      userData={{ ...cardData, location, isOnRest }}
      position={position}
      rotation={rotation}
      scale={registry[cardData.id] ? 2 : 0}
      {...props}
      dispose={null}
    >
      <group scale={20}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Plane.geometry}
          rotation={[0, 0, Math.PI]}
          material={materials.Back}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Plane_1.geometry}
          material={materials['Card Side']}
        />
        <mesh castShadow receiveShadow geometry={nodes.Plane_2.geometry}>
          <meshStandardMaterial
            {...materials.Front}
            map={texture}
            color="white"
          />
        </mesh>
      </group>
    </animated.group>
  )
}

useGLTF.preload('/models/uno-card.glb')

export default Card
