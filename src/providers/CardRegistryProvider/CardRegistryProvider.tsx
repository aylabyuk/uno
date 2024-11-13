import { useState } from 'react'
import CardRegistryContext from './CardRegistryContext'

import { CardRegistry } from '../../types/types'
import { Group } from 'three'

interface CardRegistryProviderProps {
  children: React.ReactElement
}

const CardRegistryProvider: React.FC<CardRegistryProviderProps> = ({
  children,
}) => {
  const [registry, setRegistry] = useState<CardRegistry>({})

  const addToRegistry = (id: string, card: Group) => {
    setRegistry(prevRegistry => ({
      ...prevRegistry,
      [id]: card,
    }))
  }

  const removeFromRegistry = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    setRegistry(({ [id]: _, ...rest }) => rest)
  }

  return (
    <CardRegistryContext.Provider
      value={{ registry, addToRegistry, removeFromRegistry }}
    >
      {children}
    </CardRegistryContext.Provider>
  )
}

export default CardRegistryProvider
