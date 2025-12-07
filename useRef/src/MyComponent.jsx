/*
useState() = Re-renders the component when the state value changes.

useRef() = "use reference" Does not cause re-renders when its value changes
           When you want a component to "remember" some information,
           but you don't want that information to trigger new renders.

        1.Accessing/Interacting with DOM elements
        2.Handling Focus,Animations and Transitions
        3.Managing Timers and Intervals
*/
import React,{useState,useEffect,useRef} from "react"
function MyComponent() {

    const ref=useRef(0);
    const inputRef = useRef(null)

    console.log(ref);
    
    useEffect(()=>{
        console.log("Component Rendered");
        console.log(inputRef)
    })

    function handleClick(){
        inputRef.current.focus();
        inputRef.current.style.background = "yellow"
    }
    return (
        <div>

            <button onClick={handleClick}>
                Click Me
            </button>
            <input type="text" ref={inputRef}/>
        </div>
  )
}

export default MyComponent