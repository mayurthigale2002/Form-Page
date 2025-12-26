import React, { useState } from 'react'

const App = () => {


  const[data,setData]=useState({name:"",password:""})


  console.log(data)

  const handler =(e)=>{
    setData({...data,[e.target.name]:e.target.value})
    console.log(data)
  }


      
const Submit=(e)=>{

  e.preventDefault()

  console.log(data)

  alert("Submitedddd")

  setData({name:"",password:""})

}
  

  return (
    <>
    <form action="" onSubmit={(e)=>{Submit(e)}}>
    <br /><br />
    <div className="container">
      <h1 className='p-4 mt-3 bg-secondary text-warning text-center'>My Login Page</h1>

      <div className="container text-dark text-center mt-3">
    <label htmlFor="" ><b>Name :</b></label>
    <input type="text" name='name' id='name' placeholder='Your Name' required value={data.name}  onChange={(e)=>{handler(e)}} /> 
    <br /><br />


    <label htmlFor=""><b>Password :</b></label>
    <input type="password" name='password' id='password' placeholder='Your Password' required  value={data.password}  onChange={(e)=>{handler(e)}} /> 
    <br /><br />
    <button className='btn btn-primary'>Submit</button>
    </div>

    </div>
    
     </form>
       </>
  )
}

export default App