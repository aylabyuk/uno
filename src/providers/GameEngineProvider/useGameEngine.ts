import { useContext } from 'react'
import GameEngineContext from './GameEngineContext'

export const useGameEngine = () => {
  const context = useContext(GameEngineContext)

  if (context === undefined) {
    throw new Error('useGameEngine must be used within a GameEngineProvider')
  }

  return context
}

export default useGameEngine
