import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import { Experience } from './components/Experience'
import { AccumulativeShadows, RandomizedLight } from '@react-three/drei'

const App = () => {
  useEffect(() => {})

  return (
    <>
      <Canvas
        shadows
        camera={{ position: [-1.92452, 2.530358, 4.11017], fov: 80 }}
      >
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
