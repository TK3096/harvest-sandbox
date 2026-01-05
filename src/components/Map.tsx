import { Field } from './Field'
import { useGameStore } from '../stores/game'
import { TILE_SIZE } from '../constants'

export const Map = () => {
  const { fields, actionType, onWaterField, onSell, onPlant } = useGameStore()

  const handleClickField = (index: number) => {
    switch (actionType) {
      case 'water':
        onWaterField(index)
        break
      case 'sell':
        onSell(index)
        break
      case 'plant':
        onPlant(index)
        break
      default:
        break
    }
  }

  console.log(fields)

  return (
    <>
      {fields.map((field, index) => {
        return (
          <Field
            key={index}
            x={(index % 3) * (TILE_SIZE + 20)}
            y={-Math.floor(index / 3) * (TILE_SIZE + 20)}
            onClick={() => handleClickField(index)}
            isWatered={field.isWatered}
          >
            {field.isOccupied && field.growthStage <= 1 && (
              <group>
                <mesh position={[-20, 20, 5]}>
                  <sphereGeometry args={[10, 20, 5]} />
                  <meshLambertMaterial color='#b89365' />
                </mesh>

                <mesh position={[20, 20, 5]}>
                  <sphereGeometry args={[10, 20, 5]} />
                  <meshLambertMaterial color='#b89365' />
                </mesh>

                <mesh position={[0, -20, 5]}>
                  <sphereGeometry args={[10, 20, 5]} />
                  <meshLambertMaterial color='#b89365' />
                </mesh>
              </group>
            )}

            {field.isOccupied &&
              field.growthStage >= 2 &&
              field.growthStage < 6 && (
                <mesh position={[0, 0, 15]}>
                  <cylinderGeometry args={[15, 15, 30, 20]} />
                  <meshLambertMaterial color='#228b22' />
                </mesh>
              )}

            {field.isOccupied && field.growthStage >= 6 && (
              <group>
                {/* CARROT ROOT */}
                <mesh position={[0, -10, 5]}>
                  <coneGeometry args={[18, 45, 16]} />
                  <meshStandardMaterial color='#f57c00' />
                </mesh>

                {/* ROOT TIP (slightly darker) */}
                <mesh position={[0, -32, 5]}>
                  <coneGeometry args={[5, 12, 12]} />
                  <meshStandardMaterial color='#e65100' />
                </mesh>

                {/* TOP BULGE (above ground) */}
                <mesh position={[0, 12, 5]}>
                  <sphereGeometry args={[16, 16, 16]} />
                  <meshStandardMaterial color='#fb8c00' />
                </mesh>

                {/* LEAVES */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <mesh
                    key={i}
                    position={[0, 25 + i * 8, 5]}
                    rotation={[
                      0,
                      (i * Math.PI) / 2.5,
                      Math.PI / 6 + (i % 2 ? 0.2 : -0.2),
                    ]}
                  >
                    <cylinderGeometry args={[2, 4, 35]} />
                    <meshStandardMaterial color='#2e7d32' />
                  </mesh>
                ))}
              </group>
            )}
          </Field>
        )
      })}
    </>
  )
}
