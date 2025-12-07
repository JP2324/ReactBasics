
function Button(){
    //1
    let count =0
    const handleClick = (name)=>{
        if(count <3 ){
            count++;
            console.log(`${name} you clicked me ${count} times`);
        }else{
            console.log(`${name} stop clicking me`);
        }
    }
    //2
    const handleClick2 = (name)=> console.log(`${name} stop clicking me`);
    
    //3
    const handleClick3 = (e) => e.target.textContent ="Ouch!";
    

    return(
    <button onClick={(e)=>handleClick3(e)}>Click me</button>
)
}

export default Button