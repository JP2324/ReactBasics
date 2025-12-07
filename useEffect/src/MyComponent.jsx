/*
useEffect() = React hook that tells React DO SOME CODE WHEN (pick one):
              This component re-renders 
              This component mounts 
              The state of a value

useEffect(function,[dependencies])

1. useEffect(()=>{})                // Runs after every re-render
2. useEffect(()=>{},[])             //Runs only on mount
3. useEffect(()=>{},[stateValue])   //Runs on mount + when value changes

USES : 
1. Event Listeners
2. DOM manipulation
3. Subscriptions 
4. Fetching (real time updates)
5. Clean up when a component unmounts 

*/

import React, {useState,useEffect} from 'react';

function MyComponent(){

    const [count,setCount] = useState(0)
    const [color,setColor] = useState("green")



    // Update document title after every render
    useEffect(()=>{
        document.title = `Count: ${count} ${color}`
        return () =>{//optional
            //cleanup code 
            console.log("Cleaning up...")
        }
    },[count,color])



    function addCount(){
        setCount(c=> c + 1)
    }
    function subCount(){
        setCount(c=> c-1)
    }
    function changeColor(){
        setColor(c=> c === "green" ? "blue" : "green")
    }
    return(<>
        <p style={{color:color}}>
            Count : {count}
        </p>
        <button onClick={addCount}>Add</button>
        <button onClick={subCount}>Subtract</button><br />
        <button onClick={changeColor}>Change Color</button>
    </>
    )
}

export default MyComponent;