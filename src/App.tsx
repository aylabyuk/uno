import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import { Experience } from './components/Experience'
// import Deck from './components/Deck/Deck'

const App = () => {
  useEffect(() => {})

  return (
    <>
      <Canvas shadows camera={{ position: [3, 3, 3], fov: 30 }}>
        <color attach="background" args={['#ececec']} />
        <Experience />
      </Canvas>

      {/* <Deck /> */}
    </>
  )
}

export default App
