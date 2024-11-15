import React, { useMemo } from 'react'
import { Euler, Vector3 } from 'three'

import { PlayerPosition, UnoPlayer } from '../../types/types'
import sortCards from '../../utils/sortCards'
import PlayerHand from '../PlayerHand/PlayerHand'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import useDebugControls from '../../hooks/usePositioningControls'

interface OpponentHandProps {
  playerPos: PlayerPosition
  player?: UnoPlayer
}

const OpponentHand: React.FC<OpponentHandProps> = ({ playerPos, player }) => {
  const a = useDebugControls('opponent')

  const { cardsOnPile, currentPlayer } = useGameEngine()

  const discardedCard = cardsOnPile[cardsOnPile.length - 1]
  const isCurrentPlayer = player?.name === currentPlayer?.name

  let groupRotation = new Euler(0, 0, 0)
  let groupPosition = new Vector3(0, 0, 0)

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(Math.PI / 2, 0, -Math.PI / 2)
    groupPosition = new Vector3(12, 2, 0)
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(-Math.PI / 2, -Math.PI, Math.PI * 2)
    groupPosition = new Vector3(0, 2, -12)
  }

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(-Math.PI / 2, Math.PI, -Math.PI / 2)
    groupPosition = new Vector3(-12, 2, 0)
  }

  const sortedCards = useMemo(
    () => player?.hand.sort(sortCards).reverse() || [],
    [player?.hand],
  )

  return (
    <group position={groupPosition} rotation={groupRotation}>
      <PlayerHand
        isOpponent
        sortedCards={sortedCards}
        discardedCard={discardedCard}
        isCurrentPlayer={isCurrentPlayer}
      />
    </group>
  )
}

export default OpponentHand
