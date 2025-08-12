import { faPen, faPenToSquare, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useContext, useEffect, useState } from 'react'
import { serverUrl } from '../../services/serverUrl'
import { toast, ToastContainer } from 'react-toastify'
import { updateProfileApi } from '../../services/allApi'
import {userProfUpdateContext} from '../../context/ContextShare.jsx'


function EditProfile() {
  const [offCanvas, setOffcanvas] = useState(false)
  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    bio: "",
    profile: ""
  })
  const [token, setToken] = useState('')
  const [exProfile, setExProfile] = useState("")
  const [preview, setPreview] = useState("")
  const {setUserProfileStatus} = useContext(userProfUpdateContext)

  const handleProfileUpload = (e) => {
    setUserDetails({ ...userDetails, profile: e.target.files[0] })
    let url = URL.createObjectURL(e.target.files[0])
    console.log(url);

    setPreview(url)
  }

  const handleReset = () => {
    if (sessionStorage.getItem("token")) {
      const user = JSON.parse(sessionStorage.getItem('existingUser'))
      setUserDetails({ ...userDetails, username: user.username, password: user.password, confirmPassword: user.password, bio: user.bio })
      setExProfile(user.profile)
    }
    setPreview("")
  }

  const updateProfile = async () => {
    const { username, password, confirmPassword, bio } = userDetails
    if (!username || !password || !confirmPassword) {
      toast.info("Please Fill The Form Completely")
    } else if (password != confirmPassword) {
      toast.warning("passwords must match")
    }
    else {
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      if (preview) {
        const reqBody = new FormData()
        for (let key in userDetails) {
          if (key != confirmPassword) {
            reqBody.append(key, userDetails[key])
          }
        }
        const result = await updateProfileApi(reqBody, reqHeader)
        console.log(result);
        if (result.status == 200) {
          toast.success('Profile Updated Successfully')
          sessionStorage.setItem("existingUser", JSON.stringify(result.data))
          setUserProfileStatus(result)
          setOffcanvas(false)
        } else {
          toast.error('something went wrong')
        }

      }
      else {
        const reqBody = {
          username,
          password,
          profile: exProfile,
          bio
        }
        const result = await updateProfileApi(reqBody, reqHeader)
        console.log(result);
        if (result.status == '200') {
          toast.success('Profile Updated Successfully')
           sessionStorage.setItem("existingUser", JSON.stringify(result.data))
           setUserProfileStatus(result)
           setOffcanvas(false)
        } else {
          toast.error('something went wrong')
        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      const user = JSON.parse(sessionStorage.getItem('existingUser'))
      setUserDetails({ ...userDetails, username: user.username, password: user.password, confirmPassword: user.password, bio: user.bio })
      setExProfile(user.profile)
    }
  }, [])

  return (
    <>
      {offCanvas &&
        <div>
          <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>
          <div className='bg-white h-full w-100 z-50 fixed top-0 left-0'>
            <div className='flex justify-between bg-gray-900 p-3 text-white '>
              <h1 className='text-2xl'>Edit User Profile</h1>
              <FontAwesomeIcon icon={faXmark} className='fa-2x' onClick={(e) => setOffcanvas(false)}></FontAwesomeIcon>
            </div>
            <div className='my-10 flex justify-center items-center'>
              <label htmlFor="editUserProfile">
                <input type="file" onChange={(e) => handleProfileUpload(e)} id='editUserProfile' className='hidden' />
                <div className='relative'>
                  {exProfile == "" ?<img className='rounded-full w-50 h-50' src={preview ? preview : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStqCvSBuIIu-yQLsQkevusgQLZSv_aZgRzVQ&s"} alt="" />:
                  <img className='rounded-full w-50 h-50' src={preview ? preview : exProfile.startsWith("https") ?  exProfile : `${serverUrl}/imageUploads/${exProfile}`} alt="" />}
                  <FontAwesomeIcon icon={faPen} className='fa-x text-gray-300 absolute left-[140px] -bottom-[-0px] p-3 bg-yellow-400 rounded'></FontAwesomeIcon>
                </div>
              </label>
            </div>
            <div className='m-4'>
              <div className="mb-3 border border-gray-200 px-3 py-2 rounded">
                <input type="text" value={userDetails.username} onChange={(e) => setUserDetails({ ...userDetails, username: e.target.value })} placeholder='Username' className='form-control w-full' />
              </div>
              {userDetails.password != 'googlePswd' && <div className="mb-3 border border-gray-200 px-3 py-2 rounded">
                <input type="text" value={userDetails.password} onChange={(e) => setUserDetails({ ...userDetails, password: e.target.value })} placeholder='password' className='form-control w-full' />
              </div>}
              {userDetails.password != 'googlePswd' && <div className="mb-3 border border-gray-200 px-3 py-2 rounded">
                <input type="text" value={userDetails.confirmPassword} onChange={(e) => setUserDetails({ ...userDetails, confirmPassword: e.target.value })} placeholder='Confirm Password' className='form-control w-full' />
              </div>}
              <div className="mb-3 border border-gray-200 px-3 py-2 rounded">
                <textarea type="text" value={userDetails.bio} onChange={(e) => setUserDetails({ ...userDetails, bio: e.target.value })} placeholder='Bio' className='form-control w-full' ></textarea>
              </div>
            </div>
            <div className='flex justify-end'>
              <button type='button' onClick={handleReset} className='bg-orange-500 text-white px-3 py-2 me-4 rounded'>Reset</button>
              <button onClick={updateProfile} className='bg-green-500 text-white px-3 py-2 me-4 rounded'>Update</button>
            </div>
          </div>
        </div>

      }
      <button className='border boder-blue-500 px-3 py-2 text-blue-500 hover:bg-blue-600 hover:text-white' onClick={(e) => setOffcanvas(true)}><FontAwesomeIcon icon={faPenToSquare} />Edit</button>
      <ToastContainer position='top-center' theme='colored' autoClose={2000} />

    </>

  )
}

export default EditProfile