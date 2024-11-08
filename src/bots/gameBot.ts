import { Bot, isHost } from 'playroomkit'

class GameBot extends Bot {
  constructor(params: any) {
    super(params)
    if (!isHost()) return
    this.setState('health', 100)
  }
}

export default GameBot
