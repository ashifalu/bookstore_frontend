import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { Link } from 'react-router-dom'

function PaymentSuccessfull() {
  return (
    <>
    <Header/>
    <div className='md:grid grid-cols-2 py-20 px-40 flex justify center items-center'>
        <div className='ps-40'>
            <h1 className='text-6xl text-blue-700'>Congratulations...</h1>
            <p className='mt-10'>thankyou shopping with bookstore.Have a good day</p>
            <Link to={'/all-books'}>
            <button className='px-2 py-3 bg-blue-600 text-white mt-10 hover:border hover:border-blue-600 hover:text-blue-600 hover:bg-white'>Explore More Books</button>           
            </Link>
        </div>
        <div className='px-20'>
            <img src="https://i.pinimg.com/originals/32/b6/f2/32b6f2aeeb2d21c5a29382721cdc67f7.gif" alt="" className='w-3/4' />
        </div>
    </div>
    <Footer/>
    </>
   
  )
}

export default PaymentSuccessfull