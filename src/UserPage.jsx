import React,{useState,useEffect} from 'react'


const userDetails="https://jsonplaceholder.typicode.com/posts"

console.log('i am link from api',userDetails);

const UserPage = () => {
const [user,setUser]=useState([])


const userHandler=async()=>{
        const response=await fetch(userDetails)
        const newData=await response.json()
        setUser(newData)
}
useEffect(()=>{
    userHandler()
},[])

console.log(user);

  return (
    <div>
        {user.map((item)=>{
            return (
                <div className='userSection'>
                    <h2>{item.title}</h2>
                    <h3>{item.body}</h3>
                </div>
            )
        })}
    </div>
  )
}

export default UserPage