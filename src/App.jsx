import React from 'react'
import './App.css'

import StateMgm from './StateMgm'
import {useState} from 'react'
import ClickEvent from './ClickEvent'
import {Resize} from './Chat'
import FormExample from './FormExample'
import SampleArray from './SampleArray'
import TempLit from './TempLit'
import UserPage from './UserPage'
import Employee from './Employee'
import Circuit from './Circuit'
import MultiState from './MultiState'


// const user={
//   name:"Anil Kumar",
//   city:"banglore",
//   town:"bang"
// }

// const MyCar=
// {
//   model:"m4 comp",
//   year:"2023",
//   dealer:"bmw",
//   color:"black"
// }
// const myCar={
//   model:"inline-six",
//   year:"2026",
//   owner:"anil",
//   amount:"1.2cr"
// }

// const person = {
//   name: "Anil Kumar",
//   age: 22,
//   city: "Bangalore",
//   isStudent: true
// }

const App = () => {
      
    

  return ( 
    <div className ="container">
      <h1>welcome to React</h1>
      <div>
        </div>          
          {/*<FormExample/>*/}
          
         { /*<UserPage/>*/}
       {  /*<Employee/>*/}
       { /*  <Circuit/> */}
       <MultiState/>
        </div>
  )
}

export default App