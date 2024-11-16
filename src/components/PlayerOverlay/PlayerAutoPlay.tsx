import React, { useEffect } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

interface PLayerAutoPlayProps {
  triggerAutoPlay: boolean
}

const PLayerAutoPlay: React.FC<PLayerAutoPlayProps> = ({ triggerAutoPlay }) => {
  const {
    currentPlayer,
    cardsOnPile,
    playerActions: { draw, pass, play },
  } = useGameEngine()

  const lastCardOnPile = cardsOnPile[cardsOnPile.length - 1]

  useEffect(() => {
    if (triggerAutoPlay) {
      console.log('auto play')

      const matchedCards = currentPlayer?.hand.filter(
        card => card.matches(lastCardOnPile) && !card.isWildCard(),
      )

      console.log({ matchedCards, lastCardOnPile, hand: currentPlayer?.hand })

      setTimeout(() => {
        if (matchedCards?.length) {
          play(matchedCards[0])
        } else {
          draw()
        }

        setTimeout(() => {
          pass() // Call pass 200ms after draw
        }, 200)
      })
    }

    // do not use draw play, and pass as dependency
  }, [triggerAutoPlay])

  return null
}

export default PLayerAutoPlay
