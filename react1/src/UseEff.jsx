import React from 'react'
import { useEffect,useState } from 'react'

function UseEff() {
const [count , setcount]=useState(0);
   useEffect(()=>{
  console.log("useeff");
   },[])

    console.log("outside ");
  return (
    <div>
        <button onClick={()=>{setcount(count+1)}}>click</button>
    </div>
  )
}

export default UseEff