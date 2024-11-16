import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me, useIsHost } from 'playroomkit'

const PlayerView: React.FC = () => {
  const isHost = useIsHost()
  const myPlayer = me()
  const { startGame } = useGameEngine()

  const { name, photo } = myPlayer.getProfile()

  return (
    <section className="absolute flex flex-col gap-3 items-center bottom-32 right-2 rounded-md p-3 bg-white">
      <img src={photo} width={60} height={60} />
      <span className="text-center font-bold">{name}</span>

      {isHost && (
        <button
          onClick={startGame}
          className="bg-blue-500 py-3 px-6 text-white rounded-full disabled:bg-gray-300 hover:bg-blue-700"
        >
          Start New Game
        </button>
      )}
    </section>
  )
}

export default PlayerView
