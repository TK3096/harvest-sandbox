import { TILE_SIZE } from '../constants'

type Props = {
  children?: React.ReactNode
  x: number
  y: number
  onClick: () => void
  isWatered?: boolean
}

export const Field = (props: Props) => {
  const { children, x, y, onClick, isWatered = false } = props

  return (
    <group position={[x, y, 0]} onClick={onClick}>
      {children}

      <mesh receiveShadow>
        <boxGeometry args={[TILE_SIZE, TILE_SIZE, 10]} />
        <meshLambertMaterial
          color={isWatered ? '#4a3821' : '#78552a'}
          flatShading
        />
      </mesh>
    </group>
  )
}
