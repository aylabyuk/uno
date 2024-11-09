import { useMultiplayerState, usePlayersList } from 'playroomkit'
import GameEngineContext from './GameEngineContext'
import { GameDirection } from 'uno-engine/dist/src/game-directions'
import { SerializedCard } from '../../types/types'
import { getUnoCards } from '../../utils/getUnoCards'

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
  const [cardsInDeck, setcardsInDeck] = useMultiplayerState<SerializedCard[]>(
    'cardsInDeck',
    [],
  )
  const [cardsOnPile, setCardsOnPile] = useMultiplayerState<SerializedCard[]>(
    'cardsOnPile',
    [],
  )
  const [playingDirection, setPlayingDirection] =
    useMultiplayerState<GameDirection>(
      'playingDirection',
      GameDirection.CLOCKWISE,
    )

  const players = usePlayersList(true)
  players.sort((a, b) => a.id.localeCompare(b.id)) // sort player so it is in consistent order

  const gameState = {
    currentPlayer,
    nextPlayer,
    cardsInDeck: getUnoCards(cardsInDeck),
    cardsOnPile: getUnoCards(cardsOnPile),
    playingDirection,
    players,
  }

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
