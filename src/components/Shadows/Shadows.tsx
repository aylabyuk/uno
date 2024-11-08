import React from 'react'
import { AccumulativeShadows, RandomizedLight } from '@react-three/drei'

const Shadows: React.FC = () => {
  return (
    <AccumulativeShadows
      temporal
      frames={100}
      color="orange"
      colorBlend={2}
      toneMapped={true}
      alphaTest={0.75}
      opacity={2}
      scale={12}
    >
      <RandomizedLight
        intensity={Math.PI}
        amount={8}
        radius={4}
        ambient={0.5}
        position={[5, 5, -10]}
        bias={0.001}
      />
    </AccumulativeShadows>
  )
}

export default Shadows
