import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import { Value, Color } from 'uno-engine'

const PlayerHand: React.FC = () => {
  const { game } = useGameEngine()
  const player = me()

  const myPlayer = game?.getPlayer(player.id)

  console.log(myPlayer)

  return (
    <div>
      {myPlayer?.hand.map(card => (
        <li>
          <span>{Value[card.value]} - </span>
          <span>{Color[card.color]}</span>
        </li>
      ))}
    </div>
  )
}

export default PlayerHand
