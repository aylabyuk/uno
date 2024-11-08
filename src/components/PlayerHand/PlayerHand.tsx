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
        const totalCards = myPlayer.hand.length
        const startX = -((totalCards - 1) * 0.3) // Center the hand by adjusting starting position
        const x = startX + index * 0.6
        const z = index * 0.08

        return (
          <Card
            key={index}
            cardData={card}
            position={new Vector3(x, 0, z)}
            rotation={new Euler(-0.4, 0, 0)}
          />
        )
      })}
    </group>
  )
}

export default PlayerHand
