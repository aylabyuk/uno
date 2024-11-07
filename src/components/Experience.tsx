import { Environment, OrbitControls } from '@react-three/drei'
import Card from './Card/Card'
import useGameEngine from '../providers/GameEngineProvider/useGameEngine'
import { Euler, Vector3 } from 'three'

export const Experience = () => {
  const { game } = useGameEngine()

  return (
    <>
      <OrbitControls />
      {game?.deck.cards.map((card, index) => (
        <Card
          cardData={card}
          position={new Vector3(0, index * 0.011, 0)}
          rotation={new Euler(-Math.PI / 2, Math.PI, 0)}
        />
      ))}
      <Environment preset="forest" blur={2} />
    </>
  )
}
