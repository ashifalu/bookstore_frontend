import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocationDot, faSquareArrowUpRight, faXmark } from '@fortawesome/free-solid-svg-icons'
import { addApplctnApi, getAllJobsApi } from '../../services/allApi'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

function Careers() {
  const [modalStatus, setModalStatus] = useState(false)
  const [searchKey, setSearchKey] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [applicationDetails, setApplicationDetails] = useState({
    jobTitle: "",
    fullname: "",
    qualification: "",
    email: "",
    phone: "",
    coverletter: "",
    resume: ""
  })
  const [token, setToken] = useState("")
  const navigate = useNavigate()

  const getAllJobs = async (searchKey) => {
    const result = await getAllJobsApi(searchKey)
    setAllJobs(result.data);

  }

  const openModal = (jobTitle) => {
    setModalStatus(true)
    setApplicationDetails({ ...applicationDetails, jobTitle: jobTitle })
  }

  const handleReset = () => {
    setApplicationDetails({
      fullname: "",
      qualification: "",
      email: "",
      phone: "",
      coverletter: "",
      resume: ""
    })
    document.getElementById('resume-file').value = ""
  }

  const handleAdd = async () => {
    const { fullname, qualification, email, phone, coverletter, resume } = applicationDetails
    if (!token) {
      toast.info('Please Login to apply!')
      navigate('/login')
    } else if (!fullname || !qualification || !email || !phone || !coverletter || !resume) {
      toast.info("Please Fill the Form Completely")
    } else {
      const reqheader = {
        "Authorization": `Bearer ${token}`
      }
      const reqbody = new FormData()

      for (let key in applicationDetails) {
        reqbody.append(key, applicationDetails[key])
      }

      console.log(reqbody)

      const result = await addApplctnApi(reqbody, reqheader)
      setModalStatus(false)


    }
  }

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      setToken(sessionStorage.getItem('token'))
    }
  }, [])

  useEffect(() => {
    getAllJobs(searchKey)
  }, [searchKey])

  return (
    <>
      <Header />
      <div className='md:grid grid-cols-[1fr_4fr_1fr]'>
        <div></div>
        <div className='p-5'>
          <h1 className='md:text-center text-3xl my-10'>Careers</h1>
          <p className='text-justify md:text-center'> Lorem ipsum dolor  Consequuntur aut libero, consequatur itaque minima voluptatum nulla quasi odit totam dignissimos autem distinctio incidunt repellendus ad doloribus. Iure quidem asperiores quod. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellat magni atque corporis sit reiciendis repellendus commodi porro vel provident veritatis dolores exercitationem quaerat eaque pariatur, sed molestias accusamus voluptatum accusantium.</p>
        </div>
        <div></div>
      </div>
      <h1 className='md:ms-20 ms-5 text-center text-2xl my-10'>Current Openings</h1>
      <div className=' md:grid grid-cols-3'>
        <div></div>
        <div className='flex'>
          <input onChange={(e) => setSearchKey(e.target.value)} type="text" placeholder='Search By Title' className='p-2 bg-white placeholder:text-gray-400 rounded-s-md border border-gray-300 w-full' />
          <button className='text-white px-3 py-2 bg-green-900 hover:bg-green-950 rounded-e-md'>Search</button>
        </div>
        <div></div>
      </div>
      <div></div>
      <div className="px-4 md:px-20 w-full">
        {allJobs?.length > 0 ?
          allJobs.map((item, index) => (
            <div key={index} className="w-full md:w-3/4 mx-auto">
              <div className=" md:grid-cols-[1fr_4fr_1fr] my-6 p-4 ">
                <div></div>
                <div className='p-5 w-full shadow rounded border border-gray-200 mb-15 mx-auto'>
                  <div className='flex-column flex justify-center md:justify-between'>
                    <div className='w-full md:w-200'>
                      <h1>Job Title: {item?.jobTitle}</h1>
                      <hr className=' border border-gray-300 w-50 md:w-195 mt-5' />
                    </div>
                    <button className='flex text-white px-4 py-3 bg-blue-900 hover:bg-blue-950 rounded' onClick={() => openModal(item?.jobTitle)}>Apply <FontAwesomeIcon icon={faSquareArrowUpRight} className='ms-1' /> </button>
                  </div>
                  <div className='my-5'>
                    <h1 className='text-blue-600'> <FontAwesomeIcon icon={faLocationDot} />{item?.Location}</h1>
                    <h1 className='mt-3'>Job Type : {item?.jobType}</h1>
                    <h1 className='mt-3'>Salary : {item?.salary}</h1>
                    <h1 className='mt-3'>Qualification : {item?.qualification}</h1>
                    <h1 className='mt-3'>Experiance : {item?.experiance}</h1>
                    <h1 className='mt-3 text-justify'>Description : {item?.description}</h1>
                  </div>
                </div>
                <div></div>
              </div>
            </div>
          ))
          :
          <p className='text-2xl text-center my-10 text-red-500' >no job vaccancies..!</p>}
      </div>

      {modalStatus && <div className="relative z-10" aria-labelledby="dialog-title" role="dialog" aria-modal="true">

        <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl ">
              <div className="bg-white ">
                <div className='bg-gray-900 p-4 flex justify-between'>
                  <h1 className='text-xl text-white'>Application Form</h1>
                  <FontAwesomeIcon onClick={() => setModalStatus(false)} icon={faXmark} className='fa-2x text-white' />
                </div>
                {/* modal-body */}
                <div className='p-4'>
                  <div className='md:grid grid-cols-2'>
                    <div className='px-2'>
                      <div className="mb-3">
                        <input value={applicationDetails.fullname} onChange={(e) => setApplicationDetails({ ...applicationDetails, fullname: e.target.value })} type="text" placeholder='Full Name' className='p-2 w-full border border-gray-200 rounded' />
                      </div>
                      <div className="mb-3">
                        <input type="text" value={applicationDetails.email} onChange={(e) => setApplicationDetails({ ...applicationDetails, email: e.target.value })} placeholder='Email ' className='p-2 w-full border border-gray-200 rounded' />
                      </div>
                    </div>
                    <div className='px-2'>
                      <div className="mb-3">
                        <input type="text" value={applicationDetails.qualification} onChange={(e) => setApplicationDetails({ ...applicationDetails, qualification: e.target.value })} placeholder='Qualification' className='p-2 w-full border border-gray-200 rounded' />
                      </div>
                      <div className="mb-3">
                        <input type="text" value={applicationDetails.phone} onChange={(e) => setApplicationDetails({ ...applicationDetails, phone: e.target.value })} placeholder='Phone ' className='p-2 w-full border border-gray-200 rounded' />
                      </div>
                    </div>

                  </div>
                  <div className="px-2 mb-3">
                    <textarea value={applicationDetails.coverletter} onChange={(e) => setApplicationDetails({ ...applicationDetails, coverletter: e.target.value })} placeholder='Cover Letter' className='p-2 w-full border border-gray-200 rounded' ></textarea>
                  </div>
                  <div className="px-2 mb-3">
                    <label htmlFor="Upload Resume:"></label>
                    <input type="file" id='resume-file' onChange={(e) => setApplicationDetails({ ...applicationDetails, resume: e.target.files[0] })} placeholder='' className='p-2 w-full border border-gray-200 rounded file:bg-gray-300 file:p-2 file:text-gray-500' />
                  </div>
                </div>
                {/* modal-footer */}
                <div className="bg-gray-300 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button type="button" onClick={handleAdd} className="inline-flex w-full justify-center rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-green-500 sm:ml-3 sm:w-auto">Submit</button>
                  <button type="button" onClick={handleReset} className="mt-3 inline-flex w-full justify-center rounded-md bg-yellow-600 px-3 py-2 text-sm font-semibold text-white shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 hover:text-yellow-600 sm:mt-0 sm:w-auto">Reset</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>}
      <ToastContainer position='top-center' theme='colored' autoClose={2000} />
      <Footer />
    </>
  )
}

export default Careers