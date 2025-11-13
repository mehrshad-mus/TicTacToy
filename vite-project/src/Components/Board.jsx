export const Board = ({currentplayer,changeplayer, setGameboard , gameboard})=>{
    
    function handelclick(rowindex , colindex){
        setGameboard((prevgame) => {
            const copy = [...prevgame.map((innerarray) => {return [...innerarray]})]
            copy[rowindex][colindex] = currentplayer
            return copy
        })
        changeplayer((prev) => {return prev=="X" ? "O" : "X"})
    }


    return (
        <ol className='size-80 flex justify-center items-center flex-col'>
            {gameboard.map((row , rowindex) => {
                    return (
                        <ol key={rowindex} className='w-full h-1/3  flex justify-between items-center'>
                            {row.map((playersymbol , colindex) => {
                                return (
                                <button key={colindex} onClick={() => handelclick(rowindex,colindex)} disabled={playersymbol} className='w-[100px] h-[100px] flex justify-center items-center shadow-2xl font-bold text-2xl hover:border-2 hover border-cyan-300'>
                                    {playersymbol}
                                </button>
                            )})}
                        </ol>
                    )
                })}
        </ol>
    )
}
export default Board