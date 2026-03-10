import React,{useState}from 'react'

const Employee = () => {

    const[name,setName]=useState("")
    const[role,setRole]=useState("")
    const[email,setEmail]=useState("")
    const[departemtn,setDepartment]=useState("")
  return (
    <div className="empForm">
        <div className="section">
            <form>
                <label>Employee Name</label>
                <input type="text" onChange={(e)=>setName(e.target.value)}/><br/>
                <label>Employee Role</label>
                <input type="text" onChange={(e)=>setRole(e.target.value)}/><br/>
                <label>Employee Email</label>
                <input type="text" onChange={(e)=>setEmail(e.target.value)}/><br/>
                <label>Employee Department</label>
                <input type="text" onChange={(e)=>setDepartment(e.target.value)}/><br/>
                <button type='submit'>submit</button>
            </form>
        </div>

    </div>
  )
}

export default Employee