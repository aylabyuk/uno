import React from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { me } from 'playroomkit'
import usePlayerActions from '../../providers/GameEngineProvider/usePlayerActions'

const Debugger: React.FC = () => {
  const { draw, pass } = usePlayerActions()
  const myPlayer = me()
  const { currentPlayer } = useGameEngine()

  const { name, photo } = myPlayer.getProfile()

  const isCurrentPlayer = currentPlayer?.name === name

  return (
    <section className="absolute flex flex-col gap-3 items-center bottom-32 right-2 rounded-md p-3 bg-white">
      <img src={photo} width={60} height={60} />
      <span className="text-center font-bold">{name}</span>

      <div className="flex flex-row gap-3">
        <button
          disabled={!isCurrentPlayer}
          onClick={draw}
          className="bg-blue-500 py-3 px-6 text-white rounded-full disabled:bg-gray-300 hover:bg-blue-700"
        >
          Draw
        </button>
        <button
          disabled={!isCurrentPlayer}
          onClick={pass}
          className="bg-blue-500 py-3 px-6 text-white rounded-full disabled:bg-gray-300 hover:bg-blue-700"
        >
          Pass
        </button>
      </div>
    </section>
  )
}

export default Debugger
