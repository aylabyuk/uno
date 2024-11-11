import { Card, Game } from 'uno-engine'

export class UnoGame extends Game {
  private discardPile: Card[]

  constructor(playerNames: string[], houseRules?: { setup: () => void }[]) {
    super(playerNames, houseRules)
    this.discardPile = []
  }

  /**
   * Update the discard pile by adding the discarded card on top,
   * but only if the card is not the same as the last one in the pile.
   */
  updateDiscardPile(): void {
    if (this.discardedCard) {
      // Check if the discardPile is not empty and the last card's id is different
      if (
        this.discardPile.length === 0 ||
        this.discardPile[0].id !== this.discardedCard.id
      ) {
        this.discardPile.unshift(this.discardedCard) // Add discarded card to the top of the discardPile
      }
    }
  }

  /**
   * Get the current discard pile.
   */
  getDiscardPile(): Card[] {
    return this.discardPile
  }

  startNewGame(): void {
    super.newGame()
  }
}
