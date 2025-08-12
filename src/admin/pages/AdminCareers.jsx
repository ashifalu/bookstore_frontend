import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSidebar'
import Footer from '../../components/pages/Footer'
import { addJobApi, deleteJobApi, getAllApplctnsApi, getAllJobsApi } from '../../services/allApi';
import { toast, ToastContainer } from 'react-toastify'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { serverUrl } from '../../services/serverUrl';




function AdminCareers() {
  const [jobpostStatus, setJobpostStatus] = useState(true)
  const [viewApplicantStatus, setViewApplicantStatus] = useState(false)
  const [show, setShow] = useState(false);
  const [allJobs, setAlljobs] = useState([])
  const [jobAddStatus, setJobAddStatus] = useState('false')
  const [searchKey, setSearchKey] = useState('')
  const [delJobStatus, setDelJobStatus] = useState(false)
  const [allApplicant, setAllApplicant] = useState([])
  const [mailcheck,setMailCheck]= useState('')


  const handleClose = () => {
    setShow(false);
    handleReset();
  }
  const handleShow = () => setShow(true);

  const [jobDetails, setJobDetails] = useState({
    jobTitle: "",
    location: "",
    jobType: "",
    salary: "",
    qualification: "",
    experiance: "",
    description: ""
  })
  const handleReset = () => {
    setJobDetails({
      jobTitle: "",
      location: "",
      jobType: "",
      salary: "",
      qualification: "",
      experiance: "",
      description: ""
    })
  }

  const addJob = async () => {

    const { jobTitle, location, jobType, salary, qualification, experiance, description } = jobDetails
    if (!jobTitle || !location || !jobType || !salary || !qualification || !experiance || !description) {
      toast.info('plese fill the form completely')
    } else {
      const result = await addJobApi(jobDetails)
      // console.log(result);
      if (result.status == 200) {
        toast.success(result.data)
        setJobAddStatus(true)
        handleReset()
        handleClose()
      } else if (result.status == 401) {
        toast.warning(result.data)
      } else {
        toast.error('something went wrong')
      }
    }
  }
  const getAllJobs = async (searchKey) => {
    const result = await getAllJobsApi(searchKey)
    setAlljobs(result.data);

  }

  const deleteJob = async (id) => {
    const result = await deleteJobApi(id)
    if (result.data == 200) {
      setDelJobStatus(true)
    } else {
      toast.error("something went wrong")
    }
  }

  const getAllApplctns = async () => {
    const result = await getAllApplctnsApi()
    if (result.status == 200) {
      setAllApplicant(result.data)
    }
  }

  console.log(allApplicant);

  // console.log(searchKey);


  useEffect(() => {
    getAllJobs(searchKey)
    if (viewApplicantStatus == true) {
      getAllApplctns()
    }
  }, [jobAddStatus, searchKey, delJobStatus, viewApplicantStatus])

  useEffect(()=>{
      if(sessionStorage.getItem('existingUser')){
        const user = JSON.parse(sessionStorage.getItem("existingUser"))
        // console.log(user.email);
        setMailCheck(user.email)
        
      }
    },[])

  return (

    <>
      {mailcheck!="" && mailcheck=='bookstoreAdmin@gmail.com'?<div>
        <div>

        {show && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg relative">
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b pb-3 mb-4">
                <h2 className="text-xl font-bold text-blue-700">Application Form</h2>
                <button
                  onClick={handleClose}
                  className="text-gray-600 hover:text-red-600 text-2xl leading-none"
                >
                  &times;
                </button>
              </div>

              {/* Modal Body */}
              <p className="text-sm text-gray-600 mb-3">Please fill the following details:</p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <input
                  value={jobDetails.jobTitle}
                  onChange={(e) => setJobDetails({ ...jobDetails, jobTitle: e.target.value })}
                  type="text"
                  placeholder="Job Title"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <input
                  value={jobDetails.location}
                  onChange={(e) => setJobDetails({ ...jobDetails, location: e.target.value })}
                  type="text"
                  placeholder="Location"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <input
                  value={jobDetails.jobType}
                  onChange={(e) => setJobDetails({ ...jobDetails, jobType: e.target.value })}
                  type="text"
                  placeholder="Job Type"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <input
                  value={jobDetails.salary}
                  onChange={(e) => setJobDetails({ ...jobDetails, salary: e.target.value })}
                  type="text"
                  placeholder="Salary"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <input
                  value={jobDetails.qualification}
                  onChange={(e) => setJobDetails({ ...jobDetails, qualification: e.target.value })}
                  type="text"
                  placeholder="Qualification"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <input
                  value={jobDetails.experiance}
                  onChange={(e) => setJobDetails({ ...jobDetails, experiance: e.target.value })}
                  type="text"
                  placeholder="Experience"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
                <textarea
                  value={jobDetails.description}
                  onChange={(e) => setJobDetails({ ...jobDetails, description: e.target.value })}
                  placeholder="Description"
                  className="w-full border border-gray-300 rounded px-3 py-2"
                />
              </form>

              {/* Modal Footer */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                >
                  Reset
                </button>
                <button
                  onClick={addJob}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}




      </div>

      <AdminHeader />
      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />

        </div>
        <div className='m-10'>
          <div className='flex justify-center items-center m-10'>
            <p onClick={(e) => { setJobpostStatus(true); setViewApplicantStatus(false) }} className={jobpostStatus ? 'px-4 py-3 text-blue-500 border-gray-300  border-t border-r' : 'px-4 py-3 border-b border-gray-300'}>Job Post</p>
            <p onClick={(e) => { setViewApplicantStatus(true); setJobpostStatus(false) }} className={viewApplicantStatus ? 'px-4 py-3 text-blue-500 border-gray-300 border-l border-t ' : 'px-4 py-3 border-b border-gray-300'}>View Appliant</p>
          </div>
          {jobpostStatus &&
            <div className="p-4">
              {/* Search + Add Job */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex">
                  <input
                    onChange={(e) => setSearchKey(e.target.value)}
                    type="text"
                    placeholder="Job Title"
                    className="border border-gray-300 rounded-l px-3 py-2 focus:outline-none"
                  />
                  <button className="bg-green-700 text-white px-4 rounded-r">
                    Search
                  </button>
                </div>
                <button onClick={handleShow} className="border border-blue-400 text-blue-500 px-4 py-2 rounded hover:bg-blue-50">
                  Add Job
                </button>
              </div>

              {/* Job Card */}
              {allJobs?.length > 0 ?
                allJobs.map((item, index) => (
                  <div key={index} className="border rounded shadow-sm p-4 bg-white mb-5">
                    <div className="flex justify-between items-start">
                      <h2 className="text-lg font-medium mb-2">{item?.jobTitle}</h2>
                      <button type='button' onClick={() => deleteJob(item?._id)} className="bg-red-600 text-white px-3 py-1 rounded flex items-center space-x-1 hover:bg-red-700">
                        <span>Delete</span>
                        <i className="fas fa-trash-alt"></i> {/* Font Awesome icon */}
                      </button>
                    </div>
                    <hr className="my-2" />

                    <div className="text-gray-700 space-y-1">
                      <div className="flex items-center text-blue-500 gap-2">
                        <FontAwesomeIcon icon={faLocationDot} />
                        <span>{item?.location}</span>
                      </div>
                      <div>Job Type: {item?.jobType}</div>
                      <div>Salary: {item?.salary}</div>
                      <div>Qualification: {item?.qualification}</div>
                      <div>Experience: {item?.experiance}</div>
                    </div>

                    <p className="text-gray-600 mt-2 text-sm">
                      Description:{item?.description}
                    </p>
                  </div>
                ))
                :
                <div>
                  <p>No Job Added</p>
                </div>}
            </div>
          }
          {
            viewApplicantStatus &&
            <div className="p-4">
              {/* Search bar */}
              <div className="flex mb-4">
                <input
                  type="text"
                  placeholder="Job Title"
                  className="border border-gray-300 rounded-l px-3 py-2 focus:outline-none"
                />
                <button className="bg-green-700 text-white px-4 rounded-r">
                  Search
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                {allApplicant?.length > 0 ? <table className="min-w-full border border-gray-200">
                  <thead>
                    <tr className="bg-blue-600 text-white">
                      <th className="px-4 py-2 text-left">SL:NO</th>
                      <th className="px-4 py-2 text-left">Job Title</th>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Qualification</th>
                      <th className="px-4 py-2 text-left">Email</th>
                      <th className="px-4 py-2 text-left">Phone</th>
                      <th className="px-4 py-2 text-left">Cover Letter</th>
                      <th className="px-4 py-2 text-left">Resume</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Example empty row - you can map through your data */}
                    {allApplicant?.map((item, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="px-4 py-2">{index + 1}</td>
                        <td className="px-4 py-2">{item.jobTitle}</td>
                        <td className="px-4 py-2">{item.name}</td>
                        <td className="px-4 py-2">{item.qualification}</td>
                        <td className="px-4 py-2">{item.email}</td>
                        <td className="px-4 py-2">{item.phone}</td>
                        <td className="px-4 py-2">{item?.coverletter}</td>
                        <td className="px-4 py-2"><Link to={`${serverUrl}/pdfUploads/${item?.resume}`} className='text-blue-700 underline' target='_blank' >Resume</Link></td>
                      </tr>
                    ))
                    }
                  </tbody>
                </table>
                  :
                  <p className='text-2xl text-center text-red-500 mt-4' >No Application yet..!</p>}
              </div>
            </div>
          }

        </div>
      </div>



      <ToastContainer position='top-center' theme='colored' autoClose={2000} />
      <Footer />
      </div> :
      <div className='md:grid grid-cols-3 md:px-10 px-5 my-10'  >
          <div></div>
          <div>
            <img src="https://i.gifer.com/5F5d.gif" alt="" style={{width:"100%",height:"400px"}}/>
            <h1 className='text-center text-2xl text-blue-700'>Please <Link to={'/login'} className="text-red-600 underline" >Login</Link>  to Explore More...</h1>
          </div>
      </div>
      }
    </>

  )
}

export default AdminCareers