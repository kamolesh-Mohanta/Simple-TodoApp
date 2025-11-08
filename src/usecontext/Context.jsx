import React, { createContext } from 'react'
import Child1 from './Child1';
import Child2 from './Child2';

export const contextData = createContext({});
const Context = () => {
    const user = {
        name: "kamolesh",
         age: 21
        } 
      return (
   <contextData.Provider value={user}>
        <Child1 />
        <Child2 />
   </contextData.Provider>
  )
}

export default Context
