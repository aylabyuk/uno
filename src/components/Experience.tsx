import { Environment, OrbitControls } from '@react-three/drei'
import Table from './Table/Table'

export const Experience = () => {
  return (
    <>
      {/* <OrbitControls
        enablePan
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      /> */}
      <Table />
      {/* <PlayerHand /> */}
      <Environment preset="forest" blur={2} />
    </>
  )
}
