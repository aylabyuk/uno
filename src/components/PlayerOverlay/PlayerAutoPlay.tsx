import React, { useEffect } from 'react'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'

interface PLayerAutoPlayProps {
  progress: number
  resetProgress: () => void
}

const PLayerAutoPlay: React.FC<PLayerAutoPlayProps> = ({
  progress,
  resetProgress,
}) => {
  const {
    playerActions: { draw, pass },
  } = useGameEngine()

  useEffect(() => {
    if (progress >= 360) {
      console.log('auto play')

      setTimeout(() => {
        draw() // Call draw first
        setTimeout(() => {
          pass() // Call pass 200ms after draw
        }, 1000)
      })

      resetProgress()
    }
  }, [draw, pass, progress, resetProgress])

  return null
}

export default PLayerAutoPlay
