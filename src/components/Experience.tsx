import { Environment, OrbitControls } from '@react-three/drei'
import Table from './Table/Table'
import PlayerHand from './PlayerHand/PlayerHand'
import OponentHand from './OponentHand/OponentHand'

export const Experience = () => {
  return (
    <>
      <OrbitControls
        enablePan
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
      <Table />
      <PlayerHand />
      <OponentHand />
      <Environment preset="forest" blur={2} />
    </>
  )
}
