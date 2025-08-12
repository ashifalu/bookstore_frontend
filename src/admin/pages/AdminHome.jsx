import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSideBar from '../components/AdminSidebar'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBook, faUsers, faUserTie } from '@fortawesome/free-solid-svg-icons'
import Footer from '../../components/pages/Footer'
import { useState } from 'react'
import { useEffect } from 'react'
import { allBooksAdminApi, getAllApplctnsApi, getAllUsersApi } from '../../services/allApi'
import { Link } from 'react-router-dom'

function AdminHome() {

  const [booksCount,setBooksCount] = useState('')
  const [usersCount,setUsersCount] = useState('')
  const [applicationCount,setApplicationCount] = useState('')
  const [mailcheck,setMailCheck]= useState('')

  const data = [
    {
      "name": "Page A",
      "uv": 4000,
      "pv": 2400
    },
    {
      "name": "Page B",
      "uv": 3000,
      "pv": 1398
    },
    {
      "name": "Page C",
      "uv": 2000,
      "pv": 9800
    },
    {
      "name": "Page D",
      "uv": 2780,
      "pv": 3908
    },
    {
      "name": "Page E",
      "uv": 1890,
      "pv": 4800
    },
    {
      "name": "Page F",
      "uv": 2390,
      "pv": 3800
    },
    {
      "name": "Page G",
      "uv": 3490,
      "pv": 4300
    }
  ]

  const data01 = [
  {
    "name": "Group A",
    "value": 400
  },
  {
    "name": "Group B",
    "value": 300
  },
  {
    "name": "Group C",
    "value": 300
  },
  {
    "name": "Group D",
    "value": 200
  },
  {
    "name": "Group E",
    "value": 278
  },
  {
    "name": "Group F",
    "value": 189
  }
];
const data02 = [
  {
    "name": "Group A",
    "value": 2400
  },
  {
    "name": "Group B",
    "value": 4567
  },
  {
    "name": "Group C",
    "value": 1398
  },
  {
    "name": "Group D",
    "value": 9800
  },
  {
    "name": "Group E",
    "value": 3908
  },
  {
    "name": "Group F",
    "value": 4800
  }
];


const getCounts = async()=>{
  let res1 = await allBooksAdminApi();
  setBooksCount(res1.data.length)  
  let res2 = await getAllUsersApi();
  setUsersCount(res2.data.length)
  let res3 = await getAllApplctnsApi();
  setApplicationCount(res3.data.length)
}

  useEffect(()=>{
    if(sessionStorage.getItem('existingUser')){
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      console.log(user.email);
      setMailCheck(user.email)
      
    }
    getCounts()
  },[])

  return (
    <>
      {mailcheck !='' && mailcheck == 'bookstoreAdmin@gmail.com'?
      <div><AdminHeader />
      <div className="md:grid grid-cols-[1fr_5fr]">
        <div>
          <AdminSideBar />

        </div>
        <div className='p-4'>

          <div className="md:grid grid-cols-3 text-white">
            <div className='px-5 '>
              <div className="grid grid-cols-[1fr_3fr] bg-blue-600 rounded  p-4">
                <div className='flex justify-center items-center'>
                  <FontAwesomeIcon icon={faBook} className='fa-3x' />
                </div>
                <div>
                  <h1 className='text-xl'>Total number of Books</h1>
                  <h1 className='text-4xl'>{booksCount}+</h1>
                </div>
              </div>
            </div>
            <div className='px-5 mt-4 md:mt-0'>

              <div className="grid grid-cols-[1fr_3fr] bg-green-600 rounded p-4">
                <div className='flex justify-center items-center'>
                  <FontAwesomeIcon icon={faUsers} className='fa-3x' />
                </div>
                <div>
                  <h1 className='text-xl'>Total number of Users</h1>
                  <h1 className='text-4xl'>{usersCount}+</h1>
                </div>
              </div>
            </div>
            <div className='px-5 mt-4 md:mt-0'>
              <div className="grid grid-cols-[1fr_3fr] bg-yellow-400 rounded p-4">
                <div className='flex justify-center items-center'>
                  <FontAwesomeIcon icon={faUserTie} className='fa-3x' />
                </div>
                <div>
                  <h1 className='text-xl'>Total number of Requests</h1>
                  <h1 className='text-4xl'>{applicationCount}+</h1>
                </div>
              </div>
            </div>
          </div>

          <div className="md:grid grid-cols-2 px-5 my-20">
            <div style={{ width: "100%", height: "500px" }} className='px-10'>
              {/* chart */}
              <ResponsiveContainer width='100%' height='100%'>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="pv" fill="#8884d8" />
                  <Bar dataKey="uv" fill="#82ca9d" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ width: "100%", height: "500px" }} className='px-10'>
              <ResponsiveContainer width='100%' height='100%'>
                <PieChart>
                  <Pie data={data01} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={50} fill="#8884d8" />
                  <Pie data={data02} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#82ca9d" label />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    <Footer/>
    </div> :
       <div className='md:grid grid-cols-3 md:px-10 px-5 my-10'  >
      <div></div>
      <div>
        <img src="https://i.gifer.com/5F5d.gif" alt="" style={{width:"100%",height:"400px"}}/>
        <h1 className='text-center text-2xl text-blue-700'>Please <Link to={'/login'} className="text-red-600 underline" >Login</Link> Only Admin Can Access This page!</h1>
      </div>
      </div>
      }
       
    </>
  )
}

export default AdminHome