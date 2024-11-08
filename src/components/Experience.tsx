import { Environment, OrbitControls } from '@react-three/drei'
import Table from './Table/Table'
import PlayerHand from './PlayerHand/PlayerHand'
import OponentHand, { PlayerPosition } from './OponentHand/OponentHand'
import useGameEngine from '../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import Deck from './Deck/Deck'

export const Experience = () => {
  const { game } = useGameEngine()

  const myPlayer = me()

  const myOpponents =
    game?.players.filter(player => player.name !== myPlayer.id) || []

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

      <PlayerHand />
      <OponentHand playerPos={PlayerPosition.Left} player={myOpponents[0]} />
      <OponentHand playerPos={PlayerPosition.Middle} player={myOpponents[1]} />
      <OponentHand playerPos={PlayerPosition.Right} player={myOpponents[2]} />

      <Environment preset="forest" blur={2} />
    </>
  )
}
