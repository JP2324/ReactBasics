/*
useContext() = React hook that allowes you to share value
               between multiple levels of components
               without passing props through each level 

PROVIDER COMPONENT
1. import {createContext} from 'react'
2. export const MyContext = createContext()
3. <MyContext.Provider value={value}>
     <Child/>
   <MyContext.Provider>

CONSUMER COMPONENTS
1. import React,{useContext} from 'react'
   import {MyContext} from './ComponentA'
2. const value = useContext(MyContext)

*/








import React,{ useState } from 'react'
import ComponentA from './ComponentA.jsx'
// import ComponentB from './ComponentB.jsx'
// import ComponentC from './ComponentC.jsx'
// import ComponentD from './ComponentD.jsx'
function App() {
  return(
    <ComponentA/>
  )
}

export default App
