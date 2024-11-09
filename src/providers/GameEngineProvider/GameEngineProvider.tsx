import { useMultiplayerState, usePlayersList, addBot } from 'playroomkit'
import GameEngineContext from './GameEngineContext'
import { GameDirection, SerializedCard } from '../../types/types'
import { getUnoCards } from '../../utils/getUnoCards'
import { useCallback, useEffect, useRef } from 'react'
import { Game } from 'uno-engine'
import { serializedCard, serializedCards } from '../../utils/serializeCard'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const gameRef = useRef<Game | null>(null)

  const [currentPlayer, setCurrentPlayer] = useMultiplayerState<string>(
    'currentPlayer',
    '',
  )
  const [nextPlayer, setNextPlayer] = useMultiplayerState<string>(
    'nextPlayer',
    '',
  )
  const [cardsInDeck, setCardsInDeck] = useMultiplayerState<SerializedCard[]>(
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

  const updateGameState = useCallback(() => {
    const game = gameRef.current

    if (!game) throw new Error('Game not yet initialized')

    setCurrentPlayer(game.currentPlayer.name, true)
    setNextPlayer(game.nextPlayer.name, true)
    setCardsInDeck(serializedCards(game.deck.cards), true)
    setCardsOnPile(cardsOnPile.concat(serializedCard(game.discardedCard)))
    setPlayingDirection(game.playingDirection)
  }, [
    cardsOnPile,
    setCardsInDeck,
    setCardsOnPile,
    setCurrentPlayer,
    setNextPlayer,
    setPlayingDirection,
  ])

  // Initialize the game
  useEffect(() => {
    const fillPlayers = async () => {
      await addBot()
    }

    // make sure we have 4 players
    if (players.length < 4) {
      fillPlayers()
    }

    if (!gameRef.current && players.length === 4) {
      const playerNames = players.map(player => player.getProfile().name)
      const newGame = new Game(playerNames)

      gameRef.current = newGame

      updateGameState()
    }
  }, [players, updateGameState])

  const gameState = {
    currentPlayer,
    nextPlayer,
    cardsInDeck: getUnoCards(cardsInDeck),
    cardsOnPile: getUnoCards(cardsOnPile),
    playingDirection,
    players,
  }

  console.log(
    'playerNames',
    players.map(player => player.getProfile().name),
  )
  // console.log('gameState', gameState)

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
