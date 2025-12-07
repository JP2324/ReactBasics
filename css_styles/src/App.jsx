/*
HOW TO STYLE REACT COMPONENTS WITH CSS
(not including external frameworks or preprocessors)

1.EXTERNAL
2.MODULES
3.INLINE

*/
import Button from "./Button.jsx"
import Button2 from "./Button/Button2.jsx"
function App() {
  return (
    <>
    <Button/><p>External</p>
    <br />
    <Button2/><p>Modules</p>
    </>
  )
}

export default App
