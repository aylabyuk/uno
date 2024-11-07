// import { useGLTF, useTexture } from '@react-three/drei'
// import { Card as CardData } from 'uno-engine'
// import getCardFilename from '../../utils/getCardFilename'

// interface CardProps extends React.ComponentProps<'group'> {
//   cardData: CardData
// }

// const Card: React.FC<CardProps> = ({ cardData, ...props }) => {
//   const { nodes, materials } = useGLTF('/models/uno-card.glb')
//   const texture = useTexture(`cards/${getCardFilename(cardData)}.jpg`)

//   texture.flipY = false

//   return (
//     <group {...props} dispose={null}>
//       <mesh castShadow receiveShadow geometry={nodes.Plane.geometry}>
//         <meshStandardMaterial
//           {...materials.Front}
//           map={texture}
//           color="white"
//         />
//       </mesh>
//       <mesh
//         castShadow
//         receiveShadow
//         geometry={nodes.Plane_1.geometry}
//         material={materials.Back}
//       />
//     </group>
//   )
// }

// useGLTF.preload('/models/uno-card.glb')

// export default Card

import * as THREE from 'three'
import React from 'react'
import { useGLTF, useTexture } from '@react-three/drei'
import { GLTF } from 'three-stdlib'

import { Card as CardData } from 'uno-engine'
import getCardFilename from '../../utils/getCardFilename'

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
  const { nodes, materials } = useGLTF('/models/uno-card.glb') as GLTFResult
  const texture = useTexture(`cards/${getCardFilename(cardData)}.jpg`)

  texture.flipY = false

  return (
    <group {...props} dispose={null}>
      <group position={[0, 0.915, 0]} rotation={[Math.PI / 2, 0, 0]} scale={20}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Plane.geometry}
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
  )
}

useGLTF.preload('/models/uno-card.glb')

export default Card
