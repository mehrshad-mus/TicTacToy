import Board from './Components/Board'
import Player from './Components/Player'
import Winwrapper from './Components/Winwrapper'
import { useState } from 'react'
import { firstGameboard } from './Util/firstboard'
import winCondition from './Util/wincondition'

function App() {

    const [gameboard , setGameboard] = useState(firstGameboard)
    const [currentplayer , setCurrentplayer] = useState("X")


    return (
        <section className='w-120 h-110 border-2 flex justify-around items-center flex-col'>
            <header className='flex justify-center items-center w-100 h-15 gap-2'>
                <Player playername={"player1"} symbol = {"X"} active={currentplayer === "X"}/>
                <Player playername={"player2"} symbol = {"O"} active={currentplayer === "O"}/>
            </header>
            <Board currentplayer={currentplayer} changeplayer={setCurrentplayer} gameboard={gameboard} setGameboard={setGameboard}/>
            <Winwrapper win={winCondition(gameboard)} setGameboard={setGameboard}/>
        </section>
    )
}

export default App
