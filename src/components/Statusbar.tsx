import { useGameStore } from '../stores/game'

export const Statusbar = () => {
  const { day, money } = useGameStore()

  return (
    <div className='absolute top-2 right-2'>
      <div className='p-2 bg-white/60 rounded-md flex gap-2'>
        <div>Day: {day}</div>

        <div>💲 {money}</div>
      </div>
    </div>
  )
}
