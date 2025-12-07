/*
onChange = event handler primarily with from elements 
           ex. <input>,<textarea>,<select>,<radio>
           Triggers a function every time the value of the input changes

*/
import React,{useState} from "react"
function App() {
  const [name,setName] = useState("Guest")
  const [quantity,setQuantity] = useState();
  const [comment,setComment] = useState("");
  const [payment,setPayment] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  function handleCommentChange(event) {
    setComment(event.target.value);
  }
  function handlePaymentChange(event) {
    setPayment(event.target.value)
  }


  return(
    <div>
      <input type="" value={name} onChange={handleNameChange} />
      <p>Name : {name}</p>

      <input type="number" value={quantity} onChange={handleQuantityChange}/>
      <p>Quantity:{quantity}</p>

      <textarea name="" value ={comment} onChange={handleCommentChange} placeholder="Enter delivery instructions"></textarea>

      <p>Comment : {comment}</p>

      <select value={payment} onChange={handlePaymentChange}>
        <option value="">Select an option</option>
        <option value="visa">Visa</option>
        <option value="mastercard">MasterCard</option>
        <option value="giftcard">GiftCard</option>
      </select>

      <p>Payment : {payment}</p>
    </div>
  )
}

export default App
