import * as THREE from 'three'
import React, { useEffect, useRef } from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { GLTF } from 'three-stdlib'
import { animated, useSpring } from '@react-spring/three'

import { Card as CardData } from 'uno-engine'
import getCardFilename from '../../utils/getCardFilename'
import useCardRegistry from '../../providers/CardRegistryProvider/useCardRegistry'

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

const Card: React.FC<CardProps> = ({
  cardData,
  rotation: initialRot,
  position: initialPos,
  ...props
}) => {
  const { registry } = useCardRegistry()
  const cardRef = useRef<THREE.Group>(null)

  const { nodes, materials } = useGLTF('/models/uno-card.glb') as GLTFResult
  const texture = useTexture(`/cards/${getCardFilename(cardData)}.jpg`)

  texture.flipY = false

  const placeHolder = registry[cardData.id]

  const initialPosition = cardRef.current?.getWorldPosition(new THREE.Vector3())
  const initialRotation = cardRef.current?.getWorldQuaternion(
    new THREE.Quaternion(),
  )

  const [{ position, rotation }, api] = useSpring(() => ({
    position: initialPosition || initialPos,
    rotation: initialRotation || initialRot,
  }))

  useEffect(() => {
    if (placeHolder) {
      const targetPosition = placeHolder
        .getWorldPosition(new THREE.Vector3())
        .toArray()
      const targetRotation = placeHolder
        .getWorldQuaternion(new THREE.Quaternion())
        .toArray()
      api.start({
        position: targetPosition,
        rotation: targetRotation,
      })
    }
  }, [placeHolder, api])

  return (
    <animated.group
      ref={cardRef}
      position={position}
      rotation={rotation}
      scale={2}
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
