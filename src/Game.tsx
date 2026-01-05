import { Scene } from './components/Scene'
import { Map } from './components/Map'
import { Sidebar } from './components/Sidebar'
import { Statusbar } from './components/Statusbar'

function Game() {
  return (
    <div className='h-screen bg-linear-to-r from-cyan-500 to-blue-500'>
      <Scene>
        <Map />
      </Scene>

      <Sidebar />
      <Statusbar />
    </div>
  )
}

export default Game
