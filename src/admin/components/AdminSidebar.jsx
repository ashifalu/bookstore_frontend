import { faBagShopping, faBars, faBook, faGear } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import  { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { serverUrl } from '../../services/serverUrl'
import { adminProfUpdateContext } from '../../context/ContextShare'

function AdminSideBar() {
    const navigate = useNavigate()
    const location = useLocation()
    const [homestatus, setHomeStatus] = useState(false)
    const [bookstatus, setBookStatus] = useState(false)
    const [careerstatus, setCareerStatus] = useState(false)
    const [settingstatus, setSettingStatus] = useState(false)
    const [details,setDetails] = useState({
        username:"",
        profile:""
    })
    const {adminProfile} = useContext(adminProfUpdateContext)

    const filter = (data) => {
        if (data == 'home') {
            navigate("/admin-home")
        } else if (data == 'books') {
            navigate("/admin-books")
        } else if (data == 'careers') {
            navigate("/admin-careers")
        } else if (data == 'settings') {
            navigate("/admin-setting")
        } else {
            navigate("*")
        }
    }

    useEffect(()=> {
        if(sessionStorage.getItem('existingUser')){
            let user = JSON.parse(sessionStorage.getItem('existingUser')) 
            setDetails({username:user.username,profile:user.profile})
        }
    },[adminProfile])

    useEffect(()=>{
        if(location.pathname == "/admin-home"){
            setHomeStatus(true)
        }else  if(location.pathname == "/admin-books"){
            setBookStatus(true)
        }else  if(location.pathname == "/admin-careers"){
            setCareerStatus(true)
        }else  if(location.pathname == "/admin-setting"){
            setSettingStatus(true)
        }
    },[ ])



    return (
        <>
            <div className='bg-gray-200 w-full md:h-screen flex items-center flex-col'>
                <div className='my-10'>
                    <img src={details.profile==""?"https://cdn-icons-png.freepik.com/512/8742/8742495.png":`${serverUrl}/imageUploads/${details.profile}`} alt="no img" style={{ width: '170px', height: "170px", borderRadius: "50%" }} />

                </div>
                <h1 className='text-2xl mb-10'>{details.username}</h1>
                <div className='mb-10'>
                    <div className="mb-4" onClick={() => filter('home')}>
                        <input type="radio" id='home' className='me-3' name="path" readOnly checked={homestatus} />
                        <label htmlFor="home"><FontAwesomeIcon icon={faBars} className='me-3' />Home</label>
                    </div>
                    <div className="mb-4" onClick={() => filter('books')}>
                        <input type="radio" id='books' className='me-3' name="path" readOnly checked={bookstatus} />
                        <label htmlFor="books"><FontAwesomeIcon icon={faBook} className='me-3' />Boooks</label>
                    </div>
                    <div className="mb-4" onClick={() => filter('careers')}>
                        <input type="radio" id='careers' className='me-3' name="path" readOnly checked={careerstatus} />
                        <label htmlFor="careers"><FontAwesomeIcon icon={faBagShopping} className='me-3' />Careers</label>
                    </div>
                    <div className="mb-4" onClick={() => filter('settings')}>
                        <input type="radio" id='settings' className='me-3' name="path" readOnly checked={settingstatus} />
                        <label htmlFor="settings"><FontAwesomeIcon icon={faGear} className='me-3' />Settings</label>
                    </div>
                </div>

            </div>

        </>
    )
}

export default AdminSideBar