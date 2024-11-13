import { Box } from '@react-three/drei'
import React, { useEffect, useRef } from 'react'
import { Card as CardData } from 'uno-engine'
import { Group } from 'three'
import useCardRegistry from '../../providers/CardRegistryProvider/useCardRegistry'

interface PlaceholderProps extends React.ComponentProps<'group'> {
  cardData: CardData
}

const Placeholder: React.FC<PlaceholderProps> = ({ cardData, ...props }) => {
  const { registry, addToRegistry, removeFromRegistry } = useCardRegistry()

  const ref = useRef<Group>(null)

  useEffect(() => {
    if (!ref.current) return

    addToRegistry(cardData.id, ref.current)

    return () => {
      removeFromRegistry(cardData.id)
    }
  }, [cardData.id, addToRegistry, removeFromRegistry])

  return (
    <group ref={ref} {...props} scale={2} dispose={null}>
      <Box args={[0.1, 0.1, 0.1]}>
        <meshStandardMaterial color="royalblue" opacity={1} transparent />
      </Box>
    </group>
  )
}

export default Placeholder
