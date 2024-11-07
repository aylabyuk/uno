import { Environment, OrbitControls } from '@react-three/drei'
import Deck from './Deck/Deck'
import PlayerHand from './PlayerHand/PlayerHand'

export const Experience = () => {
  return (
    <>
      <OrbitControls
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
      {/* <Deck /> */}
      <PlayerHand />
      <Environment preset="forest" blur={2} />
    </>
  )
}
