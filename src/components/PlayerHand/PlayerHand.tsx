import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import Card from '../Card/Card'
import { Euler, Vector3 } from 'three'

const PlayerHand: React.FC = () => {
  const { game } = useGameEngine()
  const player = me()

  const myPlayer = game?.getPlayer(player.id)

  return (
    <group>
      {myPlayer?.hand.map((card, index) => {
        const x = index * 0.6
        const z = index * 0.03

        return (
          <Card
            key={index}
            cardData={card}
            position={new Vector3(x, 0, z)}
            rotation={new Euler(0, 0, 0)}
          />
        )
      })}
    </group>
  )
}

export default PlayerHand
