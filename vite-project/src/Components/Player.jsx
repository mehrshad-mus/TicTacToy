import { useState } from "react"

export const Player = ({playername,symbol,active}) => {

    const[editCondition , setEditCondition] = useState(false)
    const[name , setName] = useState(playername)

    function handelclick(){
        setEditCondition((prev) => {return(!prev)})
    }

    function changehandel(e){
        setName(e.target.value)
    }

    return(
        <div className={`w-1/2 h-full ${active && "border-2"} ${active && "border-cyan-300"} flex justify-start items-center gap-2`}>
            {editCondition ? <input onChange={changehandel} value={name} className="w-30 h-1/2 text-[15px]"></input> : <span className='flex justify-center items-center w-30 h-full font-bold text-[16px]'>{name}</span>}
            <span className='flex justify-center items-center h-full font-bold'>{symbol}</span>
            <button onClick={handelclick} className='flex justify-center items-center h-full'>{editCondition ? "Save" : "Edit"}</button>
        </div>
    )
}
export default Player