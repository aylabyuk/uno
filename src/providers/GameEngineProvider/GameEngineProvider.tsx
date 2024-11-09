import { useMultiplayerState, usePlayersList } from 'playroomkit'
import GameEngineContext from './GameEngineContext'
import { Card } from 'uno-engine'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [currentPlayer, setCurrentPlayer] = useMultiplayerState<string>(
    'currentPlayer',
    '',
  )
  const [nextPlayer, setNextPlayer] = useMultiplayerState<string>(
    'nextPlayer',
    '',
  )
  const [cardsOnDeck, setCardsOnDeck] = useMultiplayerState<Card[]>(
    'cardsOnDeck',
    [],
  )
  const [cardsOnPile, setCardsOnPile] = useMultiplayerState<Card[]>(
    'cardsOnPile',
    [],
  )
  const [playingDirection, setPlayingDirection] = useMultiplayerState<number>(
    'playingDirection',
    1,
  )
  const players = usePlayersList(true)
  players.sort((a, b) => a.id.localeCompare(b.id)) // sort player so it is in consistent order

  return (
    <GameEngineContext.Provider value={}>{children}</GameEngineContext.Provider>
  )
}

export default GameEngineProvider
