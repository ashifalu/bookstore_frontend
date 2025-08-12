import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { Link } from 'react-router-dom'
import ViewBook from './ViewBook'
import { addedBooksApi, getAllBooksApi, purchasedBooksApi } from '../../services/allApi'
import { toast } from 'react-toastify'

function AllBook() {
  const[token,setToken] = useState('')
  const[allBooks,setAllBooks] = useState([])
  const[tempArr,setTempArr] = useState([])
  const[searchKey, setSearchKey] = useState('')

  const getAllBooks = async(token,searchKey)=>{
    const reqHeader ={
      "Authorization" : `Bearer ${token}`
    }
    const result = await getAllBooksApi(reqHeader,searchKey)
    console.log(result);
    setAllBooks(result.data)
    setTempArr(result.data)
    
  }

  const filter = (data)=> {
    if(data == 'No-Filter'){
      setAllBooks(tempArr)
    }else{
      setAllBooks(tempArr.filter((item)=>{item.category.toLowerCase() == data.toLowerCase()}))
    }
  }


  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      const tok = sessionStorage.getItem('token')
      setToken(tok)
      getAllBooks(tok,searchKey)
    }
  },[searchKey])
  
  return (

    <>
    <Header/>
  { token? <div>
    <h1 className='my-10 text-center text-3xl'>Collection</h1>
    <div className='md:grid grid-cols-3'>
    <div></div>
    <div className='flex'>
      <input onChange={(e)=>setSearchKey(e.target.value)} type="text" placeholder='Search By Title' className='bg-white p-2 border px-2 border-gray-200 w-full' />
      <button className='bg-blue-900 text-white hover:bg-blue-950 rounded p-2'>search</button>
    </div>
    <div></div>
    </div>
    <div className='md:grid grid-cols-[1fr_4fr] md:px-10 px-5 '>
      <div>
        <h1 className='text-2xl font-medium my-4'>Filter</h1>

        <div className='my-2 flex'>
          <input type="radio" id='Literary Fiction' name='filter' onClick={()=>filter('Literary Fiction')} />
          <label htmlFor='Literary Fiction'className='ms-3'>Literary Fiction</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Horror' name='filter' onClick={()=>filter('Horror')} />
          <label htmlFor='Horror'className='ms-3'>Horror</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Phylosophy' name='filter' onClick={()=>filter('Phylosophy')} />
          <label htmlFor='Phylosophy'className='ms-3'> Phylosophy</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Auto Biography' name='filter' onClick={()=>filter('Auto Biography')} />
          <label htmlFor='Auto Biography'className='ms-3'>Auto Biography</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Romance' name='filter' onClick={()=>filter('Romance')} />
          <label htmlFor='Romance'className='ms-3'>Romance</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Mystory Thriller' name='filter' onClick={()=>filter('Mystory Thriller')} />
          <label htmlFor='Mystory Thriller'className='ms-3'>Mystory Thriller</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Self-Help' name='filter' onClick={()=>filter('Self-Help')}/>
          <label htmlFor='Self-Help'className='ms-3'>Self-Help</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='Politics' name='filter' onClick={()=>filter('Politics')} />
          <label htmlFor='Politics'className='ms-3'>Politics</label>
        </div>
        <div className='my-2 flex'>
          <input type="radio" id='No-Filter' name='filter' onClick={()=>filter('No-Filter')} />
          <label htmlFor='No-Filter'className='ms-3'>No-Filter</label>
        </div>
      </div>
      <div className='md:grid grid-cols-4'>
       {allBooks?.length>0 ? 
       allBooks?.map((item,index)=>(
        <div className='p-3' key={index} hidden={item?.status == 'pending' || item?.status == 'sold'}>
          <div className="bg-white shadow-md rounded-md p-4"  >
              <img
                src={item.imageUrl}
                alt="The Da Vinci Code"
                className="w-full h-64 object-contain mb-4"
              />
              <div className='flex justify-center items-center flex-col'>
                <p className="text-sm text-blue-600">{item.author}</p>
                <h3 className="font-semibold">{item.title.slice(0,20)}...</h3>
                <Link to={`/view-book/${item?._id}`} className='w-full'>
                    <button className='bg-blue-900 text-white p-2 w-full rounded mt-2 hover:bg-blue-950'>View Book</button>
                </Link>
              </div>
              
          </div>
        </div>
       ))
       
        :
        <p>Loading..</p>
        }
        
      </div>
    </div>

  </div>
  : 
  <div className='md:grid grid-cols-3 md:px-10 px-5 my-10'  >
      <div></div>
      <div>
        <img src="https://i.gifer.com/5F5d.gif" alt="" style={{width:"100%",height:"400px"}}/>
        <h1 className='text-center text-2xl text-blue-700'>Please <Link to={'/login'} className="text-red-600 underline" >Login</Link>  to Explore More...</h1>
      </div>
  </div>}
  <Footer/>
    </>
  )
}

export default AllBook