import React,{useState} from "react"
function MyComponent() {
    const [food,setFoods] = useState(["Apple","Orange","Banana"])

    function handleAddFood() {
        const newFood = document.getElementById("foodInput").value;
        document.getElementById("foodInput").value="";

        setFoods(c => ([...c,newFood]))
    }
    function handleRemoveFood(index) {
        setFoods(food.filter(( _ ,i) => i !== index));
    }
    
    return(
        <div>
            <h2>
                List of Food
            </h2>
            <ul>
                {food.map((food,index) => 
                <li key={index} onClick={()=>handleRemoveFood(index)}>
                    {food}
                </li>)}
            </ul>
            <input type="text" id="foodInput" placeholder="Enter Food Name"/>
            <button onClick={handleAddFood}>Add Food</button>

           
        </div>
    )
}

export default MyComponent