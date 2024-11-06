import { Card, Color, Value } from 'uno-engine'

const getCardFilename = (card: Card): string => {
  if (card.color && card.value <= 9) {
    return `${Color[card.color].toLowerCase()}${card.value}`
  } else if (card.value === Value.SKIP) {
    return `${Color[card.color].toLowerCase()}Skip`
  } else if (card.value === Value.REVERSE) {
    return `${Color[card.color].toLowerCase()}Reverse`
  } else if (card.value === Value.DRAW_TWO) {
    return `${Color[card.color].toLowerCase()}DrawTwo`
  } else if (card.value === Value.WILD) {
    return `wild`
  }
  return `drawFour`
}

export default getCardFilename
