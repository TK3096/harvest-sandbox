import { useGameStore } from '../stores/game'
import { cn } from '../utils/cn'

export const Sidebar = () => {
  const { onSleep, onSetActionType, actionType } = useGameStore()

  return (
    <div className='absolute top-2 left-2'>
      <div className='p-2 bg-white/60 rounded-md flex flex-col'>
        <button
          className={cn(
            'text-3xl rounded-md px-3 py-2 cursor-pointer hover:bg-black/20 transition-colors',
            actionType === 'plant' && 'bg-black/20',
          )}
          onClick={() => onSetActionType('plant')}
        >
          🌱
        </button>

        <button
          className={cn(
            'text-3xl rounded-md px-3 py-2 cursor-pointer hover:bg-black/20 transition-colors',
            actionType === 'water' && 'bg-black/20',
          )}
          onClick={() => onSetActionType('water')}
        >
          💧
        </button>

        <button
          className={cn(
            'text-3xl rounded-md px-3 py-2 cursor-pointer hover:bg-black/20 transition-colors',
            actionType === 'sell' && 'bg-black/20',
          )}
          onClick={() => onSetActionType('sell')}
        >
          🚜
        </button>

        <button
          className='text-3xl rounded-md px-3 py-2 cursor-pointer hover:bg-black/20 transition-colors'
          onClick={() => {
            onSetActionType(undefined)
            onSleep()
          }}
        >
          🛌
        </button>
      </div>
    </div>
  )
}
