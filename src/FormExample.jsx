


import React,{useState}  from 'react'
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const FormExample = () => {

   
  const[userName,setUserName]=useState("")

  const[newUserDetails,setNewUserDetails]=useState()

  const notify = () => toast("Your Data is Uploaded Successfully");

  const getUserName=(event)=>{
        setUserName(event.target.value)
  }
  const userDetails=(e)=>{
    e.preventDefault()
      setNewUserDetails(userName)
      notify()
  }
  return (
    <div>
      <section className='formSection'>
        <h2>Hello,{newUserDetails}</h2>
         <ToastContainer />
        <div className='inputDiv '>

          <form onSubmit={userDetails}>
            <input type="text" placeholder='Enter your name' onChange={getUserName}/>
          <br></br>
          <button className="submitBtn" type='submit'>submit</button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default FormExample