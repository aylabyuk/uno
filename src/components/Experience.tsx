import { Environment, OrbitControls } from '@react-three/drei'
import { me } from 'playroomkit'

import Table from './Table/Table'
import PlayerHand from './PlayerHand/PlayerHand'
import OponentHand from './OponentHand/OponentHand'
import useGameEngine from '../providers/GameEngineProvider/useGameEngine'
import Deck from './Deck/Deck'
import { PlayerPosition } from '../types/types'
import DiscardPile from './DiscardPile/DiscardPile'

export const Experience = () => {
  const { game } = useGameEngine()

  const myPlayer = me()

  if (!game?.players) return

  const myOpponents =
    game.players.filter(player => player.name !== myPlayer.getProfile().name) ||
    []

  return (
    <>
      <OrbitControls
        enablePan
        makeDefault
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
      <Table />
      <Deck />
      {/* <DiscardPile /> */}

      <PlayerHand />
      <OponentHand playerPos={PlayerPosition.Left} player={myOpponents[0]} />
      <OponentHand playerPos={PlayerPosition.Middle} player={myOpponents[1]} />
      <OponentHand playerPos={PlayerPosition.Right} player={myOpponents[2]} />

      <Environment preset="forest" blur={2} />
    </>
  )
}
