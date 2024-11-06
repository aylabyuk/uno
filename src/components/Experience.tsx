import { Environment, OrbitControls } from '@react-three/drei'
import Card from './Card/Card'
import useGameEngine from '../providers/GameEngineProvider/useGameEngine'

export const Experience = () => {
  const { game } = useGameEngine()

  return (
    <>
      <OrbitControls />
      <Card cardData={game?.deck.cards[0]} />
      <Environment preset="city" blur={2} />
    </>
  )
}
