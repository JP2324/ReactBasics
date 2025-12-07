import React , {useState} from 'react';


function MyComponent(params) {
    const [name,setName] = useState("someone");    
    const [age,setAge]= useState(0);
    const [isEmployed,setEmployed] = useState(false)

    const updateName =()=>{
        setName("jayjay")
        console.log(name);
        
    }

    const increaseAge = ()=>{
        setAge(age+1)
    }
    const decreaseAge = ()=>{
        setAge(age-1)
    }
    const toggleEmployedStatus =() =>{
        setEmployed(!isEmployed)
    }
    return(
        <div>
            <p>Name:{name}</p>
            <button onClick={updateName}>Set Name</button>
            <p>Age:{age}</p>

            <button onClick={increaseAge}>Increment Age</button>
            
            <button onClick={decreaseAge}>Decrease Age</button>

            <p>Is Employed : {isEmployed ? "Yes" : "No"}</p>
            <button onClick={toggleEmployedStatus}>Toggle Status</button>
        </div>
    )
}

export default MyComponent