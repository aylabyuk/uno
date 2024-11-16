import React, { useEffect, useState } from 'react'
import { Vector3 } from 'three'

import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import Placeholder from '../Card/Placeholder'

const Deck: React.FC = () => {
  const { cardsInDeck } = useGameEngine()
  const [, setLeavingCard] = useState<string | null>(null)
  const [displayedCards, setDisplayedCards] = useState(cardsInDeck)

  useEffect(() => {
    // Detect card removal
    if (displayedCards.length > cardsInDeck.length) {
      const removedCard = displayedCards.find(
        card => !cardsInDeck.some(c => c.id === card.id),
      )
      if (removedCard) {
        setLeavingCard(removedCard.id)

        // Delay the removal from displayedCards
        setTimeout(() => {
          setDisplayedCards(cardsInDeck)
          setLeavingCard(null)
        }, 1000)
      }
    } else {
      setDisplayedCards(cardsInDeck) // Sync cards if no removal detected
    }
  }, [cardsInDeck, displayedCards])

  return (
    <group position={new Vector3(-5, 0.4, -6)}>
      {displayedCards.map((card, index) => {
        return (
          <group key={card.id} position={[0, index * 0.008, 0]}>
            <Placeholder
              cardData={card}
              rotation={[Math.PI, 2.26, 0]}
              location="deck"
            />
          </group>
        )
      })}
    </group>
  )
}

export default Deck
