import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'

import { Experience } from './components/Experience'
import { Suspense, useEffect } from 'react'
import PlayerView from './components/PlayerView/PlayerView'
import { Box } from '@react-three/drei'

const CanvasWrapper = ({ children }) => {
  useEffect(() => {
    console.log('Canvas mounted')
    return () => {
      console.log('Canvas unmounted')
    }
  }, [])

  return (
    <Canvas
      frameloop="demand"
      shadows
      camera={{ position: [0, 43, 35], fov: 30 }}
    >
      {children}
    </Canvas>
  )
}

const App = () => {
  return (
    <>
      <CanvasWrapper>
        {/* <Shadows /> */}
        <Suspense fallback={<Box />}>
          <Physics debug colliders="cuboid">
            <Experience />
          </Physics>
        </Suspense>
      </CanvasWrapper>

      <PlayerView />
    </>
  )
}

export default App
