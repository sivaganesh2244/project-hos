import React from 'react'
import Title from './Title'

const Navbar = () => {
  return (
    <div style={{
      height:"100px",
      width:"100%",
      backgroundColor:"blue", 
      display:"block",
    }}> 
      <ul>
        <a  href='/' style={{margin:"5vh",color:"white" ,fontSize:"3vh", padding:"10px"}}>Home</a>
        <a href='./patients' style={{margin:"5vh", color:"white" ,fontSize:"3vh",padding:"10px" }}>Patients</a>
        <a href='./about' style={{margin:"5vh", color:"white" ,fontSize:"3vh" ,padding:"10px"}}>About</a>
      </ul>
      <Title/>
    </div>
  )
}

export default Navbar
