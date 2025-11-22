
import FormDiv from "./Form"
import { useState } from "react"
export function handleSubmit(){
<FormDiv/>
}

export default function Send({src, text }){
    const [comment, setComment]=useState("")
    const today=new Date()
     function handleClik(){
        alert(`the day today is ${today}`)
     }
     
return (
    <div className="p-6 h-40 rounded-lg shadow-lg bg-white flex justify-center h-1/2 w-full gap-6 max-w-2xl">
        <div>
            <img src={src} alt="avatr"  className="w-10 h-10 rounded-full"/>
        </div>
        <div>
            <p><textarea name="" id="" className="border border-1 " placeholder="type  your comment" 
            onChange={(e)=>setComment(e.target.value)}
            >{text}</textarea></p>
        </div>
        <button type="submit" className=" rounded-lg shadow-lg bg-sky-500 hover:bg-blue-400 hover:text-white w-20 h-20" aria-placeholder="write comment"
        onClick={handleClik}
        >Send</button>
    </div>
)
}