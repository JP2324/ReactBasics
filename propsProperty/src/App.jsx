/*
props = read only properties that are shared between components 
        A parent component can send data to a child component
        <Component key = value />
*/

/*
propTypes = a mechanism that ensures that the passed value 
            is of the correct datatype.
            
            age:PropTypes.number
*/
import Student from "./Student.jsx"

function App() {
  return (
    <>
      <Student name = "Spongebob" age = {21} isStudent={true}/>
      <Student name = "Patrick" age = {35} isStudent={false}/>
      <Student name = "Squidward" age = {50} isStudent={false}/>
      <Student name = "Sandy" age = {27} isStudent={true}/>
    </>
  )
}
//Default props are deprecated in newer React versions
export default App
