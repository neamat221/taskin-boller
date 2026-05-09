import { useState } from "react"

export default function Count(){
    const [count,setCount] = useState(0);
    const handel = () =>{
        const newCount = count + 1;
        setCount(newCount)

    }


    const countStyle = {
        border: '2px soli yellow'

    }
    return(
        <div style={countStyle}>
        <h3>Count: {count}</h3>
        <button onClick={handel}>Add me</button>
        
        </div>
    )
}