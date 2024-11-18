import React, { useEffect } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

interface PLayerAutoPlayProps {
  triggerAutoPlay: boolean
}

const PLayerAutoPlay: React.FC<PLayerAutoPlayProps> = ({ triggerAutoPlay }) => {
  const {
    currentPlayer,
    cardsOnPile,
    playerActions: { draw, pass, play, playWild },
  } = useGameEngine()

  const lastCardOnPile = cardsOnPile[cardsOnPile.length - 1]

  useEffect(() => {
    if (triggerAutoPlay) {
      console.log('auto play')

      const matchedCards = currentPlayer?.hand.filter(card =>
        card.matches(lastCardOnPile),
      )

      setTimeout(() => {
        if (matchedCards?.length) {
          const cardToUse = matchedCards[0]

          if (cardToUse.isWildCard()) {
            playWild(cardToUse, Math.floor(Math.random() * 4) + 1)
          } else {
            play(cardToUse)
          }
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
