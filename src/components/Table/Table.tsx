import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import { GLTF } from 'three-stdlib'
import { memo } from 'react'

type GLTFResult = GLTF & {
  nodes: {
    Plane: THREE.Mesh
    Plane_1: THREE.Mesh
    Plane_2: THREE.Mesh
  }
  materials: {
    Bottom: THREE.MeshStandardMaterial
    Side: THREE.MeshStandardMaterial
    Top: THREE.MeshStandardMaterial
  }
}

const Table = (props: JSX.IntrinsicElements['group']) => {
  const { nodes, materials } = useGLTF('/models/stage.glb') as GLTFResult

  return (
    <group {...props} dispose={null}>
      <group scale={[357.143, 833.333, 224.972]}>
        <mesh geometry={nodes.Plane.geometry} material={materials.Bottom} />
        <mesh geometry={nodes.Plane_1.geometry} material={materials.Side} />
        <mesh geometry={nodes.Plane_2.geometry} material={materials.Top} />
      </group>
    </group>
  )
}

useGLTF.preload('/models/stage.glb')

export default memo(Table)
