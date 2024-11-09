import { usePlayersList } from 'playroomkit'
import GameEngineContext from './GameEngineContext'
import { Game } from 'uno-engine'
import { useCallback, useEffect, useState } from 'react'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [count, setCount] = useState(0)

  const playerNames = usePlayersList(true)
    .sort((a, b) => a.getProfile().name.localeCompare(b.getProfile().name)) // sort players so it is consistent order
    .map(player => player.getProfile().name)

  const update = useCallback(() => setCount(val => (val += 1)), [])

  useEffect(() => {
    if (count === 0) {
      window.game = new Game(playerNames)

      window.game.on('beforedraw', update)
      window.game.on('draw', update)
      window.game.on('beforepass', update)
      window.game.on('beforecardplay', update)
      window.game.on('cardplay', update)
      window.game.on('nextplayer', update)
      window.game.on('end', update)
    }
  }, [playerNames, count, update])

  return (
    <GameEngineContext.Provider value={{ game: window.game, pile: [] }}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
