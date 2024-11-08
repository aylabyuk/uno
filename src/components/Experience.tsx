import { Environment, OrbitControls } from '@react-three/drei'
import Table from './Table/Table'
import PlayerHand from './PlayerHand/PlayerHand'
import OponentHand, { PlayerPosition } from './OponentHand/OponentHand'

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

      <OponentHand playerPos={PlayerPosition.Left} />
      <OponentHand playerPos={PlayerPosition.Middle} />
      <OponentHand playerPos={PlayerPosition.Right} />

      <Environment preset="forest" blur={2} />
    </>
  )
}
