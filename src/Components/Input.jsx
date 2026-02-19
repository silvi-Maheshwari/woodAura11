import React, { useRef, useState } from 'react'

const Input = () => {
  const[count, setcount]= useState(0)
  const[count2, setcount2]= useState(0)


   const handleclick=()=>{
    setcount(0)
   }

  return (
    <div>
      <h2>Count: {count}</h2>
      <button onClick={() => setcount(count + 1)}>Increment Count</button>
      <button onClick={handleclick}>Reset</button>
    

    

      <h2>Count2: {count2}</h2>
      <button onClick={() => setcount2(count2 + 1)}>Increment Count2</button>
      <button onClick={() => setcount2(0)}>Reset Count
        
        2</button>
      
    </div>
  )
}

export default Input
