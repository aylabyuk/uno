import { useGLTF, useTexture } from '@react-three/drei'
import { Card as CardData } from 'uno-engine'
import getCardFilename from '../../utils/getCardFilename'

interface CardProps {
  cardData: CardData
}

const Card: React.FC<CardProps> = ({ cardData }) => {
  const { nodes, materials } = useGLTF('/models/uno-card.glb')
  const texture = useTexture(`cards/${getCardFilename(cardData)}.jpg`)

  texture.flipY = false

  return (
    <group dispose={null}>
      <mesh castShadow receiveShadow geometry={nodes.Plane.geometry}>
        <meshStandardMaterial
          {...materials.Front}
          map={texture}
          color="white"
        />
      </mesh>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane_1.geometry}
        material={materials.Back}
      />
    </group>
  )
}

useGLTF.preload('/models/uno-card.glb')

export default Card
