import React from 'react'
import Header from './Components/Header'
// import Body from './Components/Body'
import './App.css'
import Navbar from './Components/Navbar'
import { Outlet } from 'react-router-dom'

function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Navbar />
    </>
  )
}

export default App