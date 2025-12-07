/* 
Updater Function = A function passed as an argument to setState() usually 
                   ex. setYear(arrow function)
                   Allow for safe updates based on the previous state
                   Used with multiple state updates and asynchronous funcitons 
                   Good practice to use updater function
*/


import React , {useState} from "react"
function Counter(){
    const [count,setCount] = useState(0)

    const increment = ()=>{
        setCount(count+1);
        
        //setCount(count+1);
        //setCount(count+1);

        // Uses the CURRENT state to calculate the NEXT state
        // set function do not trigger an update
        // React batches together state updates for performance reasons
        // NEXT state becomes the CURRENT state after an update
        //so use updater function

        setCount(prevCount => prevCount+1) // This works perfectly 
        // Takes the PENDING state to calculate NEXT state
        // React puts your updater function in a queue (waiting in line )
        // During the next render , it will call them in the same order 

    }
    const decrement = ()=>{
        setCount(count-1);
    }
    const reset = ()=>{
        setCount(0);
    }
    return (
        <div className="counter-container">
            <p className="count-display">{count}</p>
            <button className="counter-button" onClick={decrement}>decrement</button>
            <button className="counter-button" onClick={increment}>increment</button>
            <button className="counter-button" onClick={reset}>reset</button>
        </div>
    )
}

export default Counter