import * as THREE from 'three'
import React from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { GLTF } from 'three-stdlib'

import { Card as CardData } from 'uno-engine'
import getCardFilename from '../../utils/getCardFilename'
import { RigidBody } from '@react-three/rapier'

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
  isOnHand?: boolean
}

const Card: React.FC<CardProps> = ({ cardData, isOnHand, ...props }) => {
  const { nodes, materials } = useGLTF('/models/uno-card.glb') as GLTFResult
  const texture = useTexture(`/cards/${getCardFilename(cardData)}.jpg`)

  texture.flipY = false

  return (
    <RigidBody
      type={isOnHand ? 'fixed' : 'dynamic'}
      mass={0.05}
      friction={0.05}
      restitution={0.1}
      linearDamping={0.05}
      angularDamping={0.3}
    >
      <group {...props} scale={2} dispose={null}>
        <group
          position={[0, 0.915, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={20}
        >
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
      </group>
    </RigidBody>
  )
}

useGLTF.preload('/models/uno-card.glb')

export default Card
