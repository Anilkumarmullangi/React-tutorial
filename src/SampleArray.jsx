import React from 'react'


import {userData} from './data'

console.log(userData)

let players=[
  {
    cricket:"hardik",
    tennis:"sania",
    chess:"anand",
    hockey:"dhyan chand"
  }
]

const SampleArray = () => {
  return (
    <div>
      
         <div style={{border: "1px solid black"}}>
          {userData.map((user)=>{
            return(
              <div>
                {user.username}
                {user.email}
                {user.address.street}
                </div>
            )
          })}
          </div>
    </div>
  )
}

export default SampleArray