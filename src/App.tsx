import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import Shadows from './components/Shadows/Shadows'
import GameEngineProvider from './providers/GameEngineProvider/GameEngineProvider'

const App = () => {
  return (
    <>
      <Canvas shadows camera={{ position: [0, 43, 35], fov: 30 }}>
        <GameEngineProvider>
          <>
            <Shadows />
            <Experience />
          </>
        </GameEngineProvider>
      </Canvas>
    </>
  )
}

export default App
