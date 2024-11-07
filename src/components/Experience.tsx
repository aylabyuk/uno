import { Environment, OrbitControls } from '@react-three/drei'
import Deck from './Deck/Deck'

export const Experience = () => {
  return (
    <>
      <OrbitControls
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
      <Deck />
      <Environment preset="forest" blur={2} />
    </>
  )
}
