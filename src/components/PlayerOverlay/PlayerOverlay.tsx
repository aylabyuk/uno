import React from 'react'
import usePlayers from '../../providers/GameEngineProvider/usePlayers'
import PlayerAvatar from './PlayerAvatar'
import { PlayerPosition } from '../../types/types'
import { me } from 'playroomkit'
import getPlayerOrder from '../../utils/getPlayerOrder'

const PlayerOverlay: React.FC = () => {
  const myPlayer = me()
  const players = usePlayers()

  if (players.length !== 4) return

  const orderedPlayers = getPlayerOrder(players, myPlayer)

  return (
    <>
      <PlayerAvatar player={myPlayer} />
      <PlayerAvatar
        player={orderedPlayers.left}
        position={PlayerPosition.Left}
      />
      <PlayerAvatar
        player={orderedPlayers.middle}
        position={PlayerPosition.Middle}
      />
      <PlayerAvatar
        player={orderedPlayers.right}
        position={PlayerPosition.Right}
      />
    </>
  )
}

export default PlayerOverlay
