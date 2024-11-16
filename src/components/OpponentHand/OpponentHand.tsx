import React, { useMemo } from 'react'
import { Euler, Vector3 } from 'three'

import { CardLocation, PlayerPosition, UnoPlayer } from '../../types/types'
import sortCards from '../../utils/sortCards'
import PlayerHand from '../PlayerHand/PlayerHand'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

interface OpponentHandProps {
  playerPos: PlayerPosition
  player?: UnoPlayer
}

const OpponentHand: React.FC<OpponentHandProps> = ({ playerPos, player }) => {
  const { cardsOnPile, currentPlayer } = useGameEngine()

  const discardedCard = cardsOnPile[cardsOnPile.length - 1]
  const isCurrentPlayer = player?.name === currentPlayer?.name
  let location: CardLocation = 'unknown'

  let groupRotation = new Euler(0, 0, 0)
  let groupPosition = new Vector3(0, 0, 0)

  if (playerPos === PlayerPosition.Left) {
    groupRotation = new Euler(Math.PI / 2, 0, -Math.PI / 2)
    groupPosition = new Vector3(12, 2, 0)
    location = 'opponentLeft'
  }

  if (playerPos === PlayerPosition.Middle) {
    groupRotation = new Euler(-Math.PI / 2, -Math.PI, Math.PI * 2)
    groupPosition = new Vector3(0, 2, -12)
    location = 'opponentMiddle'
  }

  if (playerPos === PlayerPosition.Right) {
    groupRotation = new Euler(-Math.PI / 2, Math.PI, -Math.PI / 2)
    groupPosition = new Vector3(-12, 2, 0)
    location = 'opponentRight'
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
        location={location}
      />
    </group>
  )
}

export default OpponentHand
