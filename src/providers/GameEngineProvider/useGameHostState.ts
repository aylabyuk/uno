import _ from 'lodash'
import { addBot, useIsHost, useMultiplayerState } from 'playroomkit'
import { MutableRefObject, useCallback, useEffect } from 'react'
import { Game } from 'uno-engine'

import {
  GameDirection,
  SerializedCard,
  SerializedPlayer,
} from '../../types/types'
import {
  serializedPlayer,
  serializedPlayers,
} from '../../utils/PlayerSerializer/serializePLayers'
import {
  serializedCard,
  serializedCards,
} from '../../utils/CardSerializer/serializeCards'
import usePlayers from './usePlayers'

const useGameHostState = (gameRef: MutableRefObject<Game | null>) => {
  const isHost = useIsHost()
  const players = usePlayers()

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
  const [unoPlayers, setUnoPlayers] = useMultiplayerState<SerializedPlayer[]>(
    'unoPlayers',
    [],
  )

  // Update the game (HOST)
  const updateGameState = useCallback(() => {
    if (!isHost) return

    console.log('update requested')

    const game = gameRef.current

    if (!game) throw new Error('Game not yet initialized')

    if (!_.isEqual(game.currentPlayer.name, currentPlayer?.name)) {
      setCurrentPlayer(serializedPlayer(game.currentPlayer), true)
    }

    if (!_.isEqual(game.nextPlayer.name, nextPlayer?.name)) {
      setNextPlayer(serializedPlayer(game.nextPlayer), true)
    }

    const serializedDeck = serializedCards(game.deck.cards)
    if (!_.isEqual(serializedDeck, cardsInDeck)) {
      setCardsInDeck(serializedDeck, true)
    }

    const serializeDiscardedCard = serializedCard(game.discardedCard)
    const lastCardOnPile = cardsOnPile[cardsOnPile.length - 1]
    if (!_.isEqual(serializeDiscardedCard, lastCardOnPile)) {
      setCardsOnPile(cardsOnPile.concat(serializeDiscardedCard), true)
    }

    if (!_.isEqual(game.playingDirection, playingDirection)) {
      setPlayingDirection(game.playingDirection, true)
    }

    const serializePlayers = serializedPlayers(game.players)
    if (!_.isEqual(serializePlayers, unoPlayers)) {
      setUnoPlayers(serializedPlayers(game.players), true)
    }
  }, [
    isHost,
    gameRef,
    currentPlayer?.name,
    nextPlayer?.name,
    cardsInDeck,
    cardsOnPile,
    playingDirection,
    unoPlayers,
    setCurrentPlayer,
    setNextPlayer,
    setCardsInDeck,
    setCardsOnPile,
    setPlayingDirection,
    setUnoPlayers,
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
  }, [gameRef, isHost, players, updateGameState])

  return {
    requestUpdate: updateGameState,
    currentPlayer,
    nextPlayer,
    cardsInDeck,
    cardsOnPile,
    unoPlayers,
    playingDirection,
  }
}

export default useGameHostState
