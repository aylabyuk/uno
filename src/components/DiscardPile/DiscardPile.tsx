import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { Euler, Vector3 } from 'three'
import Card from '../Card/Card'

const DiscardPile: React.FC = () => {
  const { pile } = useGameEngine()

  console.info({ pile })
  return (
    <group
      position={new Vector3(0, 0.2, 2)}
      rotation={new Euler(-Math.PI / 2, 0, 0)}
    >
      {pile.map(card => (
        <Card key={card.id} cardData={card} />
      ))}
    </group>
  )
}

export default DiscardPile
