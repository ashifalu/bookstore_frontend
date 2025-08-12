import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSidebar'
import Footer from '../../components/pages/Footer'
import { allBooksAdminApi, approveBookApi, getAllUsersApi } from '../../services/allApi'
import { Link } from 'react-router-dom'

function AdminBooks() {
  const [booklistStatus,setBooklistStatus] = useState(true)
  const [usersStatus,setUsersStatus] = useState(false)
  const [allBooks,setAllBooks] = useState([])
  const [approveStatus, setApproveStatus] = useState('')
  const [allUsers, setAllUsers] = useState([])
  const [mailcheck,setMailCheck]= useState('')



  const getAllBooks = async()=>{
    const result = await allBooksAdminApi()
    setAllBooks(result.data)
    
  }
  console.log(allBooks);

  const approveBook = async(id)=>{
    const result = await approveBookApi(id)
    setApproveStatus(result.data)
  }

  const getAllusers = async()=>{
    const result = await getAllUsersApi()
    setAllUsers(result.data)
  }
console.log(allUsers)

  useEffect(()=>{
    if(booklistStatus == true){
      getAllBooks()
    }
    if(usersStatus == true){
      getAllusers()
    }
  },[approveStatus,usersStatus])

  useEffect(()=>{
    if(sessionStorage.getItem('existingUser')){
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      console.log(user.email);
      setMailCheck(user.email)
      
    }
  },[])

  return (
    <>
    {mailcheck!="" && mailcheck=='bookstoreAdmin@gmail.com'?
    <div>
      <AdminHeader/>
      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar/>

        </div>
        <div className='m-10'>
        <div className='flex justify-center items-center'>
            <p onClick={(e) => { setBooklistStatus(true); setUsersStatus(false) }} className={booklistStatus ? 'px-4 py-3 text-blue-500 border-gray-300  border-t border-r' : 'px-4 py-3 border-b border-gray-300'}>Book List</p>
            <p onClick={(e) => { setUsersStatus(true); setBooklistStatus(false) }} className={usersStatus ? 'px-4 py-3 text-blue-500 border-gray-300 border-l border-t ' : 'px-4 py-3 border-b border-gray-300'}>Users</p>
          </div>
          {booklistStatus &&
         <div className="flex flex-wrap gap-6 p-8 bg-gray-100">
         {allBooks?.length>0 ?  
         allBooks?.map((item)=> (
          <div className={item?.status == 'sold'?"w-60 bg-white rounded-lg shadow p-4 text-center m-3 opacity-50" : "w-60 bg-white rounded-lg shadow p-4 text-center m-3 "}>
           <img src={item?.imageUrl} alt="Book Cover" className="mb-4 rounded-md" />
           <p className="text-blue-600 text-sm">{item?.author}</p>
           <h3 className="text-lg font-semibold">{item?.title.slice(0,20)}..</h3>
           <p className="text-pink-600 text-sm mb-4">{item?.userMail}</p>
           {item?.status == 'pending'? <button onClick={()=>approveBook(item?._id)} type='button' className="bg-green-600 text-white py-1 px-4 rounded hover:bg-green-700">
             Approve
           </button> :
           <div className="w-full flex justify-end">
            <img className='w-10 h-10' src="data:image/png;base64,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" alt="" />
           </div> 
           }
         </div>
         ))
         :
         <p>Loading...</p>
        }
       </div>
          }
          {
            usersStatus &&
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-10 bg-white">
  {allUsers?.length>0?
  allUsers.map((item)=> (
    <div className="bg-gray-200 rounded-xl p-5 flex items-center ">
    <img
      src="https://www.svgrepo.com/show/382106/avatar-placeholder.svg"
      alt="avatar"
      className="w-12 h-15 p-3 mr-3 rounded-lg bg-gray-400"
    />
    <div>
      <p className="text-sm text-red-600 mb-1">ID: {item?._id}</p>
      <p className="text-blue-600 font-medium">{item?.username}</p>
      <p className="text-black">{item?.email}</p>
    </div>
  </div>
  )):
  <p>loading..</p>}

  {/* Copy above card as many times as needed */}
</div>
          }
        </div>
        </div>
        <Footer/>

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

export default AdminBooks