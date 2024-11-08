import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import GameEngineProvider from './providers/GameEngineProvider/GameEngineProvider'
import { insertCoin } from 'playroomkit'
import { NUM_OF_PLAYERS_REQUIRED } from './constants/constants'

insertCoin({
  maxPlayersPerRoom: NUM_OF_PLAYERS_REQUIRED,
  enableBots: true,
}).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <GameEngineProvider>
        <App />
      </GameEngineProvider>
    </StrictMode>,
  )
})
