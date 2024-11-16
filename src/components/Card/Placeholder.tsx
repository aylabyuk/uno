import { Box } from '@react-three/drei'
import React, { useEffect, useRef } from 'react'
import { Card as CardData } from 'uno-engine'
import { Group } from 'three'
import useCardRegistry from '../../providers/CardRegistryProvider/useCardRegistry'
import { CardLocation } from '../../types/types'

interface PlaceholderProps extends React.ComponentProps<'group'> {
  location: CardLocation
  cardData: CardData
}

const Placeholder: React.FC<PlaceholderProps> = ({
  cardData,
  location,
  ...props
}) => {
  const { addToRegistry, removeFromRegistry } = useCardRegistry()

  const ref = useRef<Group>(null)

  useEffect(() => {
    if (!ref.current) return

    addToRegistry(cardData.id, ref.current)

    return () => {
      removeFromRegistry(cardData.id)
    }
  }, [cardData.id, addToRegistry, removeFromRegistry])

  return (
    <group
      ref={ref}
      {...props}
      scale={2}
      dispose={null}
      userData={{ location }}
    >
      <Box args={[1.12, 0.012, 1.77]}>
        <meshStandardMaterial color="royalblue" opacity={0} transparent />
      </Box>
    </group>
  )
}

export default Placeholder
