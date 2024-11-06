import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import getCardFilename from '../../utils/getCardFilename'

const Deck: React.FC = () => {
  const { game } = useGameEngine()

  const cardStrings = game?.deck.cards.map(getCardFilename) || []

  return cardStrings.map(card => <li>{card}</li>)
}

export default Deck
