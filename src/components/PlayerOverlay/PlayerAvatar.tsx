import { Decal, useTexture } from '@react-three/drei'
import { PlayerState } from 'playroomkit'
import React, { useEffect, useRef, useState } from 'react'
import { degToRad } from 'three/src/math/MathUtils.js'
import { PlayerPosition } from '../../types/types'
import useGameEngine from '../../providers/GameEngineProvider/useGameEngine'
import { useFrame, useThree } from '@react-three/fiber'
import { Color } from 'three'
import PLayerAutoPlay from './PlayerAutoPlay'
import { usePrevious } from 'react-use'
import { WAITING_TURN_DURATION } from '../../constants/constants'

interface PlayerAvatarProps {
  player: PlayerState
  position?: PlayerPosition
}

const PlayerAvatar: React.FC<PlayerAvatarProps> = ({ position, player }) => {
  const { currentPlayer, cardsOnPile } = useGameEngine()
  const profile = player.getProfile()
  const texture = useTexture(profile.photo)
  const isCurrentPlayer = currentPlayer?.name === profile.name

  const progressRef = useRef(0)
  const loadingRef = useRef(null)
  const [progress, setProgress] = useState(0)
  const colorRef = useRef(new Color('#576574')) // Start color

  const previousPlayer = usePrevious(currentPlayer)

  const getPosition = () => {
    switch (position) {
      case PlayerPosition.Left:
        return degToRad(270)
      case PlayerPosition.Middle:
        return degToRad(180)
      case PlayerPosition.Right:
        return degToRad(90)
      default:
        return degToRad(0)
    }
  }

  const get = useThree(state => state.get)

  useFrame((_, delta) => {
    const pileCard = cardsOnPile[cardsOnPile.length - 1]
    const pile = get().scene.children.find(
      child => child.name === `card_${pileCard?.id}`,
    )

    const isReady =
      pile && pile.userData.isOnRest && pile.userData.location === 'pile'

    if (isCurrentPlayer && isReady) {
      if (progressRef.current < 360) {
        progressRef.current += (360 / WAITING_TURN_DURATION) * delta

        if (progressRef.current > 360) {
          progressRef.current = 360 // Clamp to 360
        }

        setProgress(progressRef.current)

        // Interpolate color based on progress
        const t = progressRef.current / 360 // Normalize progress (0 to 1)
        colorRef.current.lerpColors(
          new Color('#44bd32'), // Start color
          new Color('#eb2f06'), // End color
          t, // Interpolation factor
        )
      }
    }
  })

  // reset each change to current player
  useEffect(() => {
    if (currentPlayer !== previousPlayer) {
      setProgress(0)
      progressRef.current = 0
    }
  }, [currentPlayer, previousPlayer])

  return (
    <group position={[0, 0, 0]} rotation={[0, getPosition(), 0]}>
      <mesh position={[0, 0.3, 6]}>
        <cylinderGeometry args={[1, 1, 0.02, 64]} />
        <meshNormalMaterial />
        <Decal
          position={[0, 1, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[2, 2, 2]}
        >
          <meshBasicMaterial
            map={texture}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </Decal>
      </mesh>

      {isCurrentPlayer && (
        <>
          <mesh position={[0, 0.3, 6]} rotation={[degToRad(270), 0, 0]}>
            <ringGeometry args={[1.2, 1.4, 30, 30]} />
            <meshBasicMaterial color="#c8d6e5" />
          </mesh>

          <mesh
            ref={loadingRef}
            position={[0, 0.3, 6]}
            rotation={[degToRad(270), 0, 0]}
          >
            <ringGeometry
              args={[1.2, 1.4, 30, 30, degToRad(90), degToRad(progress)]}
            />
            <meshBasicMaterial
              color={colorRef.current.getStyle()}
              polygonOffset
              polygonOffsetFactor={-1}
            />
          </mesh>
        </>
      )}
      <PLayerAutoPlay triggerAutoPlay={progressRef.current >= 360} />
    </group>
  )
}

export default PlayerAvatar
