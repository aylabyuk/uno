import _ from 'lodash'
import { addBot, useIsHost, useMultiplayerState } from 'playroomkit'
import { MutableRefObject, useCallback, useEffect } from 'react'

import usePlayers from './usePlayers'
import {
  getUnoPlayer,
  getUnoPlayers,
} from '../../utils/PlayerSerializer/getUnoPlayers'
import { getUnoCards } from '../../utils/CardSerializer/getUnoCards'
import { SerializedGame } from '../../types/types'
import { UnoGame } from '../../types/UnoGame'

const useGameHostState = (gameRef: MutableRefObject<UnoGame | null>) => {
  const isHost = useIsHost()
  const players = usePlayers()

  const [unoGame, setUnoGame] = useMultiplayerState<SerializedGame | null>(
    'game',
    null,
  )

  // Update the game (HOST)
  const updateGameState = useCallback(() => {
    if (!isHost) return

    const game = gameRef.current

    if (!game) throw new Error('Game not yet initialized')
    game.updateDiscardPile()

    if (!_.isEqual(game, unoGame)) {
      setUnoGame(game as unknown as SerializedGame, true)
    }
  }, [isHost, gameRef, unoGame, setUnoGame])

  // Initialize the game (HOST)
  useEffect(() => {
    if (!isHost) return

    const fillPlayers = async () => {
      if (players.length >= 4) return
      await addBot()
    }

    // make sure we have 4 players, add bots
    if (players.length < 4) {
      fillPlayers()
    }

    if (!gameRef.current && players.length === 4) {
      const playerNames = players.map(player => player.getProfile().name)
      const newGame = new UnoGame(playerNames)
      newGame.updateDiscardPile()

      console.info('GAME CREATED', { players: playerNames, game: newGame })
      gameRef.current = newGame

      updateGameState()
    }
  }, [gameRef, isHost, players, updateGameState])

  const startGame = useCallback(() => {
    if (!unoGame || !isHost) return

    gameRef.current?.startNewGame()
    updateGameState()
  }, [gameRef, isHost, unoGame, updateGameState])

  if (!unoGame) {
    return null
  }

  return {
    requestUpdate: updateGameState,
    currentPlayer:
      unoGame._currentPlayer && getUnoPlayer(unoGame._currentPlayer),
    cardsInDeck: getUnoCards(unoGame.drawPile.shuffle.cards),
    cardsOnPile: getUnoCards(unoGame.discardPile),
    players: getUnoPlayers(unoGame._players),
    playingDirection: unoGame?.direction,
    startGame,
  }
}

export default useGameHostState
