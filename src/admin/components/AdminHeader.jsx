import { faPowerOff } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { useNavigate } from 'react-router-dom'

function AdminHeader() {
  const navigate = useNavigate()

  const handleLogout = ()=> {
    sessionStorage.removeItem('existingUser')
    sessionStorage.removeItem('token')
    navigate('/')
  }
  return (
    <>
    <nav className='px-5 py-3 flex'>
    <div className='flex items-center'>
        <img src="" alt="" />
        <h1 className='text-3xl hidden md:flex font-bold ms-2 '>BOOK STORE</h1>
 </div>

 <div className='ms-auto'>
    <button type='button' onClick={handleLogout} className='border rounded px-4 py-3'><FontAwesomeIcon icon={faPowerOff} className='me-2'/>Logout</button>
 </div>
    </nav>
    <div className='bg-gray-950 p-2 w-full text-center rext-white'>
        <p className='text-white'>Welcome, Admin!  You're all set to manage and monitor the system.Let's get to work!</p>

    </div>
      
    </>
  )
}

export default AdminHeader