import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import Shadows from './components/Shadows/Shadows'

const App = () => {
  return (
    <>
      <Canvas shadows camera={{ position: [0, 43, 35], fov: 30 }}>
        <Shadows />
        <Experience />
      </Canvas>
    </>
  )
}

export default App
