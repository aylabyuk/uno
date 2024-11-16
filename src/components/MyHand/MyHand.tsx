import React, { useMemo } from 'react'
import PlayerHand from '../PlayerHand/PlayerHand'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import sortCards from '../../utils/sortCards'

const MyHand: React.FC = () => {
  const { cardsOnPile, players, currentPlayer } = useGameEngine()

  const myName = me().getProfile().name
  const myPlayer = players.find(player => player.name === myName)
  const isCurrentPlayer = currentPlayer?.name === myName
  const discardedCard = cardsOnPile[cardsOnPile.length - 1]

  const sortedCards = useMemo(
    () => [...(myPlayer?.hand || [])].sort(sortCards),
    [myPlayer],
  )

  return (
    <group position={[0, 3, 11]} rotation={[0, 0, 0]}>
      <PlayerHand
        isCurrentPlayer={isCurrentPlayer}
        discardedCard={discardedCard}
        sortedCards={sortedCards}
        isOpponent={false}
        location="player"
      />
    </group>
  )
}

export default MyHand
