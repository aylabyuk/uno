import { useContext } from 'react'

import { CardRegistryContextType } from '../../types/types'
import CardRegistryContext from './CardRegistryContext'

export const useCardRegistry = (): CardRegistryContextType => {
  const context = useContext(CardRegistryContext)
  if (!context) {
    throw new Error(
      'useCardRegistry must be used within a CardRegistryProvider',
    )
  }
  return context
}

export default useCardRegistry
