import { Environment, OrbitControls } from '@react-three/drei'
import { me } from 'playroomkit'

import Table from './Table/Table'
import PlayerHand from './PlayerHand/PlayerHand'
import OponentHand from './OponentHand/OponentHand'
import useGameEngine from '../providers/GameEngineProvider/useGameEngine'
import Deck from './Deck/Deck'
import { PlayerPosition } from '../types/types'
import DiscardPile from './DiscardPile/DiscardPile'
import { useMemo } from 'react'
import AllCards from './Card/AllCards'

export const Experience = () => {
  const { players } = useGameEngine()

  const myPlayer = me()

  const myOpponents = useMemo(
    () =>
      players.filter(player => player.name !== myPlayer.getProfile().name) ||
      [],
    [myPlayer, players],
  )

  if (!players.length) return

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

      <PlayerHand />
      <OponentHand playerPos={PlayerPosition.Left} player={myOpponents[0]} />
      <OponentHand playerPos={PlayerPosition.Middle} player={myOpponents[1]} />
      <OponentHand playerPos={PlayerPosition.Right} player={myOpponents[2]} />

      <axesHelper scale={50} />
      <Environment preset="forest" blur={2} />
    </>
  )
}
