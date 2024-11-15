import { useControls } from 'leva'

const useDebugControls = (name: string) => {
  const options = {
    x: { value: 0, min: -Math.PI * 2, max: Math.PI * 2, step: 0.01 },
    y: { value: 0, min: -Math.PI * 2, max: Math.PI * 2, step: 0.01 },
    z: { value: 0, min: -Math.PI * 2, max: Math.PI * 2, step: 0.01 },
    w: { value: 0, min: -Math.PI * 2, max: Math.PI * 2, step: 0.01 },
  }

  const a = useControls(name, options)

  return a
}

export default useDebugControls
