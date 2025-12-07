import React,{useState,useEffect, use} from "react";

function MyComponent2(params) {
    const [width,setWidth] = useState(window.innerWidth);
    const [height,setHeight] = useState(window.innerHeight);

    useEffect(()=>{
        window.addEventListener("resize",handleResize)
        console.log("Event Listener added");

        return ()=>{
            window.removeEventListener("resize",handleResize)
            console.log("Event Listener removed");
        }
    },[])
    

    useEffect(()=>{ // runs when width or height changes
        document.title = `Width: ${width}px, Height: ${height}px`
    },[width,height])

    function handleResize(){
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    }

    return(<>
        <p>Window Width : {width}px</p>
        <p>Window Height : {height}px</p>
    </>)
}
export default MyComponent2;