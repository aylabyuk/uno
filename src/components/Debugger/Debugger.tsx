import { useControls } from 'leva'
import React from 'react'
import { Vector3 } from 'three'

const Debugger: React.FC = () => {
  const {
    position: { x, y, z },
  } = useControls({
    position: {
      x: 0,
      y: 0.4,
      z: 0,
    },
  })

  return (
    <mesh position={new Vector3(x, y, z)}>
      <sphereGeometry args={[0.1, 32, 32]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  )
}

export default Debugger
