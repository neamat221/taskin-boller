import { useState } from "react"

export default function Boller(){
    const [wicket,setWicket] = useState(0)
    const [run,setRun] = useState(0)
    const [over,setOver] = useState(0)

    const handelWicket = () =>{
        const updateWicket = wicket + 1;
        setWicket(updateWicket)

    }

    const handelRun = () =>{
        const updateRun = run + 1;
        setRun(updateRun)
    }

    const perOverRun = () =>{
        const OverRun = over + 1;
        setOver(OverRun)

    } 


    return(
        <div>
            <h1>Taskin Deteles</h1>
            <p>Taskin is the on of the first boller in the bangladesh</p>

            {over > 5 ? <p>Your over is done.</p> : <p>Finished The Over.</p>}


            <h2>Total Score:{run}</h2>
            <h2>Per Over Ball:{over}</h2>

            <h2>Total Wicket: {wicket}</h2>
            <button onClick={handelWicket}>Wicket</button>

            <button onClick={handelRun}>Total Score</button>
            <button onClick={perOverRun}>Per Over Ball</button>
            {/* <button onClick={perOverRun}>Per Over Ball</button> */}
        </div>

    )
}