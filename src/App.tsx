import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import { useEffect } from 'react'

const App = () => {
  useEffect(() => {})

  return (
    <Canvas shadows camera={{ position: [3, 3, 3], fov: 30 }}>
      <color attach="background" args={['#ececec']} />
      {/* <Experience /> */}
    </Canvas>
  )
}

export default App
