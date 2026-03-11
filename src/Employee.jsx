import React,{useState}from 'react'

const Employee = () => {

    const[name,setName]=useState("")
    const[role,setRole]=useState("")
    const[email,setEmail]=useState("")
    const[department,setDepartment]=useState("")

    console.log(name,role,email,department);

    const empDetails={  name,role,email,department}
    
    const empHandler=async (e)=>{
        e.preventDefault()
        console.log(empDetails);
        
        try{
            const response =await fetch("http://localhost:5000/api/emp/add-emp",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(empDetails)
        })
        alert("data posted successfully")
        }
        catch(error){
            console.log(error)
                    alert("data failed to post")
        }
    }

  return (
    <div className="empForm">
        <div className="section">
            <form onSubmit={empHandler}>
                <label>Employee Name</label>
                <input type="text" name='name' onChange={(e)=>setName(e.target.value)}/><br/>
                <label>Employee Role</label>
                <input type="text" name='role' onChange={(e)=>setRole(e.target.value)}/><br/>
                <label>Employee Email</label>
                <input type="text" name='email' onChange={(e)=>setEmail(e.target.value)}/><br/>
                <label>Employee Department</label>
                <input type="text"  name='department' onChange={(e)=>setDepartment(e.target.value)}/><br/>
                <button type='submit'>submit</button>
            </form>
        </div>

    </div>
  )
}

export default Employee