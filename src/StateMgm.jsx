


import React from 'react'
import {useState , useEffect} from 'react'

const StateMgm = () => {
    const[city,setCity]=useState("Hyderabad")

    useEffect(()=>{
        if(city === "Hyderabad"){
    setCity("Delhi")
   }
   else{
    setCity("goa")
   }
    },[])

   
  return (
    <div>
        <h1>i live in{city}</h1>
    </div>
  )
}

export default StateMgm