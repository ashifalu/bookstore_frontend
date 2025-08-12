import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSidebar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPen } from '@fortawesome/free-solid-svg-icons'
import Footer from '../../components/pages/Footer'
import { serverUrl } from '../../services/serverUrl'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileApi } from '../../services/allApi'
import { adminProfUpdateContext } from '../../context/ContextShare'
import { Link } from 'react-router-dom'

function AdminSettings() {
  const [token, setToken] = useState('')
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profile: ""
  })
  const [exProfile, setExProfile] = useState('')
  const [preview, setPreview] = useState("")
  const [mailcheck,setMailCheck]= useState('')
  
  const {setAdminProfile} = useContext(adminProfUpdateContext)

  console.log(adminDetails);

  const handleProfileUpload = (e) => {
    setAdminDetails({ ...adminDetails, profile: e.target.files[0] })
    if (e.target.files[0] != "") {
      const url = URL.createObjectURL(e.target.files[0])
      // console.log(url);

      setPreview(url)
    }
  }

  const handleReset = () => {
    let user = JSON.parse(sessionStorage.getItem('existingUser'))
    setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
    setExProfile(user.profile)
    setPreview('')
  }

  const handleUpdate = async () => {
    const reqHeader = {
          "Authorization" : `Bearer ${token}`
    }
    const { username, password, confirmPassword } = adminDetails
    if (!username || !password || !confirmPassword) {
      toast.info('Please Fill Form Completely')
    } else {
      if (password != confirmPassword) {
        toast.warning("Passwords Must Match!")
      }
       else if (preview) {
        const reqBody= new FormData()
        for(let key in adminDetails){
          reqBody.append(key,adminDetails[key])
        }
        reqBody.append('bio',"")
        const result = await updateProfileApi(reqBody,reqHeader)
        console.log(result);
        console.log(result);
              console.log(exProfile);

        if(result.status == 200){
          toast.success('Profile Updated Successfully')
          sessionStorage.setItem('existingUser',JSON.stringify(result.data))
          setAdminProfile(result)
        }else{
          toast.error('something went wrong')
        }
        
      } else {
        const result = await updateProfileApi({username,password,profile:exProfile,bio:""},reqHeader)
        console.log(result);
        if(result.status == 200){
          toast.success('Profile Updated Successfully')
          sessionStorage.setItem('existingUser',JSON.stringify(result.data))
          setAdminProfile(result)
        }else{
          toast.error('something went wrong')
        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      const tok = sessionStorage.getItem('token')
      setToken(tok)
      let user = JSON.parse(sessionStorage.getItem('existingUser'))
      setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
      setExProfile(user.profile)
      setMailCheck(user.email)
      
    }
  }, [])
  return (
    <>
      {mailcheck!="" && mailcheck=='bookstoreAdmin@gmail.com'?<div>
        <AdminHeader />
      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />

        </div>
        <div className='p-4'>
          <h1 className=' text-3xl text-center font-semibold my-10'

          >Settings</h1>
          <div className='md:grid grid-cols-2 mt-10'>
            <div className='md:px-20 px-5'>
              <p className='text-justify'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus reiciendis dolorem atque saepe animi quasi esse, mollitia sed, aliquam, maiores nihil? Vitae minus quas quibusdam cumque deserunt, ratione reprehenderit sunt.Lorem ipsum dolor sit, amet consectetur adipisicing elit. </p>

              <p className='text-justify mt-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit cupiditate consectetur deleniti vero accusantium asperiores fugit esse iure. Ad dolor obcaecati nobis odio autem eos, minima aliquam est tempora sint!Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus reiciendis dolorem atque saepe animi quasi esse, mollitia sed, aliquam, maiores nihil? Vitae minus quas quibusdam cumque deserunt, ratione reprehenderit sunt.Lorem ipsum dolor sit, amet consectetur adipisicing elit. </p>
            </div>

            <div className='md:px-10 px-5'>
              <form className='bg-blue-100 md:p-10 p-5 rounded my-10 md:my-0'>
                <div className='flex justify-center items-center'>
                  <label htmlFor="editUserProfile">
                    <input type="file" onChange={(e) => handleProfileUpload(e)} style={{ display: 'none' }} id='editUserProfile' />
                    <img src={preview ? preview : exProfile== ""? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgiO3pYW2-hwRUIU11yvmwhA8wINBrJ4T_-sXmSkXUThPCDIKQV3pMcK7khCmW4Z2Wedw&usqp=CAU'
                      : `${serverUrl}/imageUploads/${exProfile}`} alt="no img" style={{ width: '150px', height: "150px", borderRadius: "50%" }}  /> 
                    <div style={{ marginLeft: "90px", marginTop: "-40px", }}><FontAwesomeIcon icon={faPen} className='py-3 px-4 rounded text-white bg-yellow-400' /></div>
                  </label>
                </div>

                <div className='mb-3 mt-5' >
                  <input type="text" value={adminDetails.username} onChange={(e) => setAdminDetails({ ...adminDetails, username: e.target.value })} placeholder='Username' className='bg-white w-full rounded p-2' />
                </div>
                <div className='mb-3' >
                  <input type="text" value={adminDetails.password} onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })} placeholder='Password' className='bg-white w-full rounded p-2' />
                </div>
                <div className='mb-3' >
                  <input type="text" value={adminDetails.confirmPassword} onChange={(e) => setAdminDetails({ ...adminDetails, confirmPassword: e.target.value })} placeholder='Confirm Password' className='bg-white w-full rounded p-2' />
                </div>

                <div className='flex justify-between mt-10'>
                  <button onClick={handleReset} type='button' className='bg-amber-600 text-white rounded p-4 w-1/2 hover:border hover:border-amber-600 hover:text-amber-600 hover:bg-white ms-3'>Reset</button>


                  <button onClick={handleUpdate} type='button' className='bg-green-600 text-white rounded p-4 w-1/2 hover:border hover:border-green-600 hover:text-green-600 hover:bg-white ms-3'>Update</button>
                </div>

              </form>

            </div>
          </div>


        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={2000} />
      <Footer />
      </div>:
      <div className='md:grid grid-cols-3 md:px-10 px-5 my-10'  >
          <div></div>
          <div>
            <img src="https://i.gifer.com/5F5d.gif" alt="" style={{width:"100%",height:"400px"}}/>
            <h1 className='text-center text-2xl text-blue-700'>Please <Link to={'/login'} className="text-red-600 underline" >Login</Link>  to Explore More...</h1>
          </div>
      </div>}
    </>
  )
}

export default AdminSettings

