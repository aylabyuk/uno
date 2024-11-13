import { createContext } from 'react'
import { CardRegistryContextType } from '../../types/types'

const CardRegistryContext = createContext<CardRegistryContextType>({
  registry: {},
  addToRegistry: () => {
    throw new Error('Function not implemented.')
  },
  removeFromRegistry: () => {
    throw new Error('Function not implemented.')
  },
})

export default CardRegistryContext
