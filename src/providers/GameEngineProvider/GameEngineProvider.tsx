import { usePlayersList } from 'playroomkit'
import GameEngineContext, { GameEngineContextType } from './GameEngineContext'
import { Card, Game } from 'uno-engine'
import { button, useControls } from 'leva'
import { useEffect, useState } from 'react'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [game, setGame] = useState<Game | null>(null)
  const [pile, setPile] = useState<Card[]>([])

  const players = usePlayersList(true)

  const playerNames = players
    .sort((a, b) => a.getProfile().name.localeCompare(b.getProfile().name)) // sort players so it is consistent order
    .map(player => player.getProfile().name)

  console.log(playerNames)

  useControls({
    ['New Game']: button(() => {
      setPile([])
      setGame(new Game(playerNames))
    }),
  })

  // set initial card in the pile
  useEffect(() => {
    if (!game || pile.length) return

    setPile([game.discardedCard])
  }, [game, pile.length])

  // listen for changes in the pile
  useEffect(() => {
    if (!game) return

    game.on('cardplay', ({ data }) => {
      console.info('cardplay', { data })

      setPile(current => [...current, data.card])
    })
  }, [game])

  const gameState: GameEngineContextType = {
    game,
    pile,
  }

  window.game = game

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
