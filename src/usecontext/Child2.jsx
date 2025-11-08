import React, { useContext } from 'react'
import { contextData } from './Context'

const Child2 = () => {
    const {name,age} = useContext(contextData);

  return (
    <div>
      <h2>My name is: {name} Mohanta</h2>
      <h3>My age is : {age} years old</h3>
    </div>
  )
}

export default Child2
