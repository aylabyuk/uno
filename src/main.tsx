import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { insertCoin } from 'playroomkit'
import { NUM_OF_PLAYERS_REQUIRED } from './constants/constants'
import GameBot from './bots/gameBot'
import GameEngineProvider from './providers/GameEngineProvider/GameEngineProvider'

insertCoin({
  maxPlayersPerRoom: NUM_OF_PLAYERS_REQUIRED,
  enableBots: true,
  botOptions: {
    botClass: GameBot,
  },
}).then(() => {
  createRoot(document.getElementById('root')!).render(
    // <StrictMode>
    <GameEngineProvider>
      <App />
    </GameEngineProvider>,
    // </StrictMode>,
  )
})
