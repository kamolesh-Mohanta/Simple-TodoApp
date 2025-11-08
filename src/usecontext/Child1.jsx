import React, { useContext } from 'react'
import { contextData } from './Context'

const Child1 = () => {
    const user = useContext(contextData);
  return (
    <div>
      <h2>Name: {user.name}</h2>
      <p>Age: {user.age}</p>
    </div>
  )
}

export default Child1
