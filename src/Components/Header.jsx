import { useEffect, useState } from 'react'
import Logo from "../assets/Logo.png"


function Header() {
  const [btnName, setBtnName] = useState("Login")

  useEffect(()=>{
    console.log("hello");
  },[])
  return (
    <div className="header">
      <div className='logo-container'>
        <img className='logo' src={Logo} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contect Us</li>
          <li>Cart</li>
          <button className='login' onClick={() => {
            btnName === 'Login' ? setBtnName("LogOut") : setBtnName("Login")
          }} >{btnName}</button>
        </ul>
      </div>
    </div>
  )
}

export default Header