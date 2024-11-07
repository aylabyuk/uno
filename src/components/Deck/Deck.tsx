import React from 'react'
import { Euler, Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Card from '../Card/Card'

const Deck: React.FC = () => {
  const { game } = useGameEngine()

  return game?.deck.cards.map((card, index) => (
    <Card
      key={index}
      cardData={card}
      position={new Vector3(-1.5, index * 0.005, 0)}
      rotation={new Euler(-Math.PI / 2, Math.PI, 0)}
    />
  ))
}

export default Deck
