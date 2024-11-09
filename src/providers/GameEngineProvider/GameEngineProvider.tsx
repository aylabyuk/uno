import {
  useMultiplayerState,
  usePlayersList,
  addBot,
  useIsHost,
} from 'playroomkit'
import GameEngineContext from './GameEngineContext'
import {
  GameDirection,
  SerializedCard,
  SerializedPlayer,
} from '../../types/types'
import { getUnoCards } from '../../utils/CardSerializer/getUnoCards'
import { useCallback, useEffect, useRef } from 'react'
import { Game } from 'uno-engine'
import {
  serializedCard,
  serializedCards,
} from '../../utils/CardSerializer/serializeCards'
import { serializedPlayer } from '../../utils/PlayerSerializer/serializePLayers'
import { getUnoPlayer } from '../../utils/PlayerSerializer/getUnoPlayers'

interface GameProviderProps {
  children: React.ReactElement
}

const GameEngineProvider: React.FC<GameProviderProps> = ({ children }) => {
  const isHost = useIsHost()

  // !Important: gameRef is only available on HOST, do not use on other client
  const gameRef = useRef<Game | null>(null)

  const [currentPlayer, setCurrentPlayer] =
    useMultiplayerState<SerializedPlayer | null>('currentPlayer', null)
  const [nextPlayer, setNextPlayer] =
    useMultiplayerState<SerializedPlayer | null>('nextPlayer', null)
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

  // Update the game (HOST)
  const updateGameState = useCallback(() => {
    if (!isHost) return

    const game = gameRef.current

    if (!game) throw new Error('Game not yet initialized')

    if (game.currentPlayer.name !== currentPlayer?.name) {
      setCurrentPlayer(serializedPlayer(game.currentPlayer), true)
    }

    if (game.nextPlayer.name !== nextPlayer?.name) {
      setNextPlayer(serializedPlayer(game.nextPlayer), true)
    }

    const serializedDeck = serializedCards(game.deck.cards)
    if (serializedDeck !== cardsInDeck) {
      setCardsInDeck(serializedDeck, true)
    }

    const serializeDiscardedCard = serializedCard(game.discardedCard)
    if (serializeDiscardedCard !== cardsOnPile[cardsOnPile.length - 1]) {
      setCardsOnPile(cardsOnPile.concat(serializeDiscardedCard), true)
    }

    if (game.playingDirection !== playingDirection) {
      setPlayingDirection(game.playingDirection, true)
    }
  }, [
    cardsInDeck,
    cardsOnPile,
    currentPlayer,
    isHost,
    nextPlayer,
    playingDirection,
    setCardsInDeck,
    setCardsOnPile,
    setCurrentPlayer,
    setNextPlayer,
    setPlayingDirection,
  ])

  // Initialize the game (HOST)
  useEffect(() => {
    if (!isHost) return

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

      console.info('GAME CREATED', { players: playerNames, game: newGame })
      gameRef.current = newGame

      updateGameState()
    }
  }, [isHost, players, updateGameState])

  const gameState = {
    currentPlayer: currentPlayer && getUnoPlayer(currentPlayer),
    nextPlayer: nextPlayer && getUnoPlayer(nextPlayer),
    cardsInDeck: getUnoCards(cardsInDeck),
    cardsOnPile: getUnoCards(cardsOnPile),
    playingDirection,
    players,
  }

  console.log('gameState', gameState)

  return (
    <GameEngineContext.Provider value={gameState}>
      {children}
    </GameEngineContext.Provider>
  )
}

export default GameEngineProvider
