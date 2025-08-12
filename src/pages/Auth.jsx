import { faUser } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import { googleLoginApi, loginApi, registerApi } from '../services/allApi';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";


function Auth({ register }) {
  const navigate = useNavigate()
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: ""
  })
  console.log(userDetails);

  const handleRegister = async () => {
    const { username, password, email } = userDetails
    if (!username || !email || !password) {
      toast.info("please fill form completely")
    } else {
      const result = await registerApi({ username, email, password })
      if (result.status == 200) {
        toast.success('Registration Successfull')
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
        navigate('/login')
      } else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("something went wrong")
        setUserDetails({
          username: "",
          email: "",
          password: ""
        })
      }

    }
  }

  const handleLogin = async () => {
    const { email, password } = userDetails
    if (!email || !password) {
      toast.info("please enter all details")
    } else {
      const result = await loginApi({ email, password })
      console.log(result);
      if (result.status == 200) {
        toast.success("Login Succesfull")
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setUserDetails({
          email: "",
          password: ""
        })
        if (result.data.existingUser.email == 'bookstoreAdmin@gmail.com') {
          setTimeout(() => {
            navigate("/admin-home")
          }, 2002)
        } else {
          setTimeout(() => {
            navigate("/")
          }, 2002)
        }

      } else if (result.status == 403 || result.status == 406) {
        toast.warning(result.response.data)
        setUserDetails({
          email: "",
          password: ""
        })
      } else {
        toast.error("something went wrong")
        setUserDetails({
          email: "",
          password: ""
        })
      }

    }
  }

  const handleGoogleLogin =async (credentialResponse)=>{
    console.log(credentialResponse);
    const details =jwtDecode(credentialResponse.credential)
    console.log(details)
    const reqbody = {username: details.name, email: details.email,password:'googlePswd',profile:details.picture}
    console.log(reqbody);
    
    const result = await googleLoginApi(reqbody)
    console.log(result);
    if (result.status == 200) {
        toast.success("Login Succesfull")
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setTimeout(() => {
            navigate("/")
          }, 2002)
  }else{
    toast.error('something went wrong')
  }
}

  return (
    <>
      <div id='login-page' className='flex justify-center items-center flex-col'>
        <h1 className='text-4xl font-bold'>BOOKSTORE</h1>
        <div className='md:grid grid-cols-3 w-full mt-10'>
          <div></div>
          <div className='p-5'>
            <form action="" className='bg-gray-900 p-10 rounded-xl flex justify-center items-center flex-col'>
              <div style={{ width: "70px", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                <FontAwesomeIcon icon={faUser} className='fa-2x' />
              </div>
              {register ? <h1 className='text-2xl text-white my-4'>Register</h1> :
                <h1 className='text-2xl text-white my-4'>Login</h1>}

              {register && <div className="mb-3 w-full">
                <input value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} type="text" placeholder='Username' className='bg-white rounded px-2 py-1 w-full' />
              </div>}
              <div className="mb-3 w-full">
                <input value={userDetails.email} onChange={(e) => setUserDetails({ ...userDetails, email: e.target.value })} type="text" placeholder='Email' className='bg-white rounded px-2 py-1 w-full' />
              </div>
              <div className="mb-3 w-full">
                <input value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} type="text" placeholder='Password' className='bg-white rounded px-2 py-1 w-full' />
              </div>
              <div className='my-3 w-full'>
                {register ? <button type='button' onClick={handleRegister} className='w-full bg-green-600 text-white rounded px-2 py-1 hover:bg-green-800'>Register</button> :
                  <button type='button' onClick={handleLogin} className='w-full bg-green-600 text-white rounded px-2 py-1 hover:bg-green-800'>Login</button>}
              </div>
              {!register && <div>
                <p className='text-white'>--------------------- or ----------------------</p>
                <div className='my-3 w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      toast.error('Login Failed ')
                    }}
                  />;              </div>
              </div>}

              <div className='text-white'>
                {!register ? <p>Are You A New User? <Link to={'/register'} className='underline text-blue-400'> Register</Link></p> :
                  <p>Are You Already A User?  <Link to={'/login'} className='underline text-blue-400'> Login</Link></p>}
              </div>
            </form>
          </div>
          <div></div>

        </div>
      </div>

      <ToastContainer position='top-center' autoClose={2000} theme='colored' />
    </>

  )
}

export default Auth