import { useState } from "react"

export default function Player(){
    const [runs,setRuns] = useState(0)
    const [six,setSix] = useState(0)
    const [four,setFour] = useState(0)
    const [single,setSingle] = useState(0)
    const [double,setDouble] = useState(0)
    const [three,setThree] = useState(0)


    const handelSingle = () => {
        const updateRun = runs+1;
        const updateSingle = single + 1;
        setSingle(updateSingle)
        setRuns(updateRun)
    }

    const handelDouble = () =>{
        const updateRun = runs + 2;
        const updateDouble = double + 1;
        setDouble(updateDouble)
        setRuns(updateRun)
    }

    const handelTree = () =>{
        const updateRun = runs + 3;
        const updateThree = three + 1;
        setThree(updateThree)
        setRuns(updateRun)
    }

    const handelFour = () =>{
        const updateRun = runs + 4 ;
        const updateFour = four + 1;
        setFour(updateFour)
        setRuns(updateRun) 
    }
    const handelSix = () =>{
        const updateRun = runs + 6 ;
        const updateSix = six + 1;
        setSix(updateSix)
        setRuns(updateRun) 
    }
    
    


    return(
        <div>
            <h3>Player: Bangladeshi Batsman</h3>
            <p><small>Six:{six}</small></p>
            <p><small>Four:{four}</small></p>
            <p><small>Three:{three}</small></p>
            <p><small>Double:{double}</small></p>
            <p><small>Single:{single}</small></p>
            {
                runs > 50 && <p>Your run is 50+</p>
            }
            {
                runs > 100 && <p>Your run 100+</p>
            }
            
            <h1>Score:{runs} </h1>
            <button onClick={handelSingle} >Single</button>
            <button onClick={handelDouble} >Double</button>
            <button onClick={handelTree} >Three</button>
            <button onClick={handelFour}>Four </button>
            <button onClick={handelSix} >Six </button>
        </div>
    )
}