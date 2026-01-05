import { create } from 'zustand'
import type { FieldState } from '../types'

interface StoreState {
  day: number
  money: number
  fields: FieldState[]
  onSleep: () => void
  onWaterField: (index: number) => void
  onSell: (index: number) => void
  onPlant: (index: number) => void
  actionType?: 'plant' | 'water' | 'sell'
  onSetActionType: (type: 'plant' | 'water' | 'sell' | undefined) => void
}

export const useGameStore = create<StoreState>((set) => ({
  day: 1,
  money: 5000,
  fields: Array(9).fill({
    isOccupied: false,
    isWatered: false,
    growthStage: 0,
    price: 0,
  }),
  onSetActionType: (type) => {
    set(() => ({ actionType: type }))
  },
  onSleep: () => {
    set((state) => {
      const updateFields = state.fields.map((field) => {
        if (field.isOccupied) {
          if (field.isWatered) {
            return {
              ...field,
              isWatered: false,
              growthStage: field.growthStage + 1,
            }
          }
        }

        return field
      })

      return {
        day: state.day + 1,
        fields: updateFields,
      }
    })
  },
  onWaterField: (index: number) => {
    set((state) => {
      const updatedFields = [...state.fields]
      updatedFields[index] = {
        ...updatedFields[index],
        isWatered: true,
      }
      return { fields: updatedFields }
    })
  },
  onSell: (index: number) => {
    set((state) => {
      const updatedFields = [...state.fields]
      const fieldToSell = updatedFields[index]
      if (fieldToSell.isOccupied && fieldToSell.growthStage >= 6) {
        const earnings = fieldToSell.price
        updatedFields[index] = {
          isOccupied: false,
          isWatered: false,
          growthStage: 0,
          price: 0,
        }
        return {
          money: state.money + earnings,
          fields: updatedFields,
        }
      }
      return {}
    })
  },
  onPlant: (index: number) => {
    set((state) => {
      const updatedFields = [...state.fields]

      if (!updatedFields[index].isOccupied && state.money >= 100) {
        updatedFields[index] = {
          isOccupied: true,
          isWatered: false,
          growthStage: 0,
          price: 200,
        }
        return {
          money: state.money - 100,
          fields: updatedFields,
        }
      }
      return {}
    })
  },
}))
