import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'

import { Experience } from './components/Experience'
import Shadows from './components/Shadows/Shadows'
import { Suspense, useEffect } from 'react'
import Debugger from './components/Debugger/Debugger'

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
        <Suspense>
          <Physics debug colliders="cuboid">
            <Experience />
          </Physics>
        </Suspense>
      </CanvasWrapper>

      <Debugger />
    </>
  )
}

export default App
