import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import Shadows from './components/Shadows/Shadows'
import Debugger from './components/Debugger/Debugger'

const App = () => {
  return (
    <>
      <Canvas shadows camera={{ position: [0, 43, 35], fov: 30 }}>
        <Shadows />
        <Experience />

        <Debugger />
      </Canvas>
    </>
  )
}

export default App
