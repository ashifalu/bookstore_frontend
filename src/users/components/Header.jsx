import { faFacebook, faInstagram, faSuperpowers, faTwitter, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faBars, faUser, faPowerOff, faAddressCard } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, useNavigate } from 'react-router-dom'
import { useContext, useEffect, useState } from 'react'
import { serverUrl } from '../../services/serverUrl'
import {userProfUpdateContext} from '../../context/ContextShare.jsx'


function Header() {
  const [clickStatus, setClickStatus] = useState(false)
  const [dropDownStatus, setdropDownStatus] = useState(false)
  const [token, setToken] = useState("")
  const [userProfile,setUserProfile] = useState("")

  const navigate = useNavigate()

  const {userProfileStatus} = useContext(userProfUpdateContext)

  const handleLogout = ()=>{
    sessionStorage.removeItem('existingUser')
    sessionStorage.removeItem('token')
    navigate('/login')
  }

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      setToken(sessionStorage.getItem("token"))
    }
    if(sessionStorage.getItem("existingUser")){
      const existingUser = JSON.parse (sessionStorage.getItem("existingUser"))
      console.log(existingUser.profile);
      
      setUserProfile(existingUser.profile) 
    }
    
    
  },[userProfileStatus])

  return (
    <header>
      {/* Top Header */}
      <div className="flex justify-between items-center px-6 py-3 bg-white border-b">
        {/* Logo */}
        <img
          src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
          alt="Logo"
          className="h-10 w-auto"
        />

        {/* Title */}
        <h1 className="text-xl font-bold text-gray-800">BOOK STORE</h1>

        {/* Icons */}
        <div className="md:flex items-center gap-4 text-gray-700 hidden">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faInstagram} className="hover:text-pink-600" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faXTwitter} className='hover:text-blue-500' />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FontAwesomeIcon icon={faFacebook} className='hover:text-blue-700' />
          </a>
          <div className='md:flex hidden'>
            {!token?  <Link to={'/login'}>
          <button className='px-3 py-2 ms-5 border border-black rounded'>
              <FontAwesomeIcon icon={faUser} />  Login
            </button>
          </Link>
          :
            <div class="relative inline-block text-left">
              <div>
                <button onClick={() => setdropDownStatus(!dropDownStatus)} type="button" className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs " id="menu-button" aria-expanded="true" aria-haspopup="true">
<img
  src={
    userProfile == ""
      ? "https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg"
      : userProfile.startsWith("https")
        ? userProfile
        : `${serverUrl}/imageUploads/${userProfile}`
  }
  referrerPolicy='no-referrer'
  alt="user-icon"
  style={{ width: "50px", height: "50px", borderRadius: "50%" }}
/>
                </button>
              </div>


              {dropDownStatus && <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
                <div className="py-1" role="none">
                <Link to={"/profile"}>
                <p className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-0"> <FontAwesomeIcon icon={faAddressCard} /> Profile</p>
                </Link>                  
                <button onClick={handleLogout} type='button' className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-1"> <FontAwesomeIcon icon={faPowerOff}  /> Logout</button>
                </div>
              </div>}
            </div>}


          </div>

        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="bg-gray-900">
        <div className='flex md:hidden justify-between items-center px-3'>
          <span onClick={() => setClickStatus(!clickStatus)} className='text-white text-2xl'><FontAwesomeIcon icon={faBars} /></span>
          {!token? <Link to={'/login'}>
           <button className='px-3 py-2 ms-5 mt-2  text-white border border-white rounded cursor-pointer'>
              <FontAwesomeIcon icon={faUser} />  Login
            </button> 

          </Link>
          :
          <div class="relative inline-block text-left">
            <div>
              <button onClick={() => setdropDownStatus(!dropDownStatus)} type="button" class="inline-flex w-full justify-center gap-x-1.5 rounded-md  px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs " id="menu-button" aria-expanded="true" aria-haspopup="true">
<img
  src={
    userProfile==""?
      "https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg"
      : userProfile.startsWith("https")
        ? userProfile
        : `${serverUrl}/imageUploads/${userProfile}`
  }
  alt="user-icon"
  style={{ width: "50px", height: "50px", borderRadius: "50%" }}
/>

              </button>
            </div>


            {dropDownStatus && <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-hidden" role="menu" aria-orientation="vertical" aria-labelledby="menu-button" tabindex="-1">
              <div className="py-1" role="none">
                <Link to={"/profile"}>
                <p className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-0"> <FontAwesomeIcon icon={faAddressCard} /> Profile</p>
                </Link>
                <p  className="block px-4 py-2 text-sm text-gray-700" role="menuitem" tabIndex="-1" id="menu-item-1"> <FontAwesomeIcon icon={faPowerOff} onClick={handleLogout} /> Logout</p>
              </div>
            </div>}
          </div>}

        </div>
        <ul className={clickStatus ? 'md:flex justify-center py-2  text-white mt-4' : "md:flex hidden justify-center space-x-8 py-2 text-white text-sm font-medium"}>
          <Link to={'/'}><li className='px-3'>Home</li></Link>
          <Link to={'/all-books'}><li className='px-3' >Books</li></Link>
          <Link to={'/careers'}><li className='px-3'>Careers</li></Link>
          <Link to={'/contact'}><li className='px-3'>Contact</li></Link>
        </ul>
      </nav>
    </header>
  )
}

export default Header