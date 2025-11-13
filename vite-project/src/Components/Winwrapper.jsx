import { firstGameboard } from "../Util/firstboard"

export const Winwrapper = ({win , setGameboard}) =>{
    function handleclick(){
        setGameboard((prev)=>{
            let copy = [...prev.map((innerArry)=> { return [...innerArry]})]
            copy = firstGameboard
            return copy
        })
    }
    return(
        win ? 
            <div className="w-full h-10 flex justify-center gap-10 items-center">
                <div>winner is the {win}</div>
                <button onClick={handleclick} className="w-22 h-full hover:border-2 hover:border-cyan-300">Restart</button>
            </div> 
        : null
    )
}
export default Winwrapper