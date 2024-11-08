import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import { Experience } from './components/Experience'
import { AccumulativeShadows, RandomizedLight } from '@react-three/drei'

const App = () => {
  useEffect(() => {})

  return (
    <>
      <Canvas shadows camera={{ position: [0, 56, 0], fov: 30 }}>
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
        <Experience />
      </Canvas>
    </>
  )
}

export default App
