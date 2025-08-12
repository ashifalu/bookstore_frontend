import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { Link } from 'react-router-dom'

function Paymenterr() {
  return (
    <div>
        <Header/>
    <div className='md:grid grid-cols-2 py-20 px-40'>
        <div className='p-20'>
            <h1 className='text-5xl text-red-700'>Sorry your payment is Unsuccessfull...</h1>
            <p className='mt-10'>we appoligise for the inconvinient caused and appreciate you visited Bookstore.</p>
            <Link to={'/all-books'}>
            <button className='px-2 py-3 bg-blue-600 text-white mt-10 hover:border hover:border-blue-600 hover:text-blue-600 hover:bg-white'>Explore More Books</button>           
            </Link>
        </div>
        <div>
            <img src="https://cdn.dribbble.com/userupload/23003310/file/original-6396208ee0571627a9e2e9987dcc1974.gif" alt="" className='w-3/4' />
        </div>
    </div>
    <Footer/>
    </div>
  )
}

export default Paymenterr