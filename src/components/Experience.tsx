import { Environment, OrbitControls } from '@react-three/drei'
import { me } from 'playroomkit'

import Table from './Table/Table'
import Deck from './Deck/Deck'
import { PlayerPosition } from '../types/types'
import DiscardPile from './DiscardPile/DiscardPile'
import AllCards from './Card/AllCards'
import MyHand from './MyHand/MyHand'
import OpponentHand from './OpponentHand/OpponentHand'
import usePlayers from '../providers/GameEngineProvider/usePlayers'
import getPlayerOrder from '../utils/getPlayerOrder'

export const Experience = () => {
  const players = usePlayers()

  const myPlayer = me()

  if (!players.length) return

  const playerOrder = getPlayerOrder(players, myPlayer)

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[-10, 10, 0]} intensity={0.4} />
      <OrbitControls
        enablePan
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
      <Table />

      <AllCards />

      <Deck />

      <DiscardPile />

      <MyHand />
      <OpponentHand playerPos={PlayerPosition.Left} player={playerOrder.left} />
      <OpponentHand
        playerPos={PlayerPosition.Middle}
        player={playerOrder.middle}
      />
      <OpponentHand
        playerPos={PlayerPosition.Right}
        player={playerOrder.right}
      />

      <axesHelper scale={50} />
      <Environment preset="forest" blur={2} />
    </>
  )
}
