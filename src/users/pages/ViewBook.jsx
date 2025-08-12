import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRightToBracket, faCamera, faEye, faXmark } from '@fortawesome/free-solid-svg-icons'
import { useParams } from 'react-router-dom'
import { makePaymentApi, viewBookApi } from '../../services/allApi'
import { serverUrl } from '../../services/serverUrl'
import { loadStripe } from '@stripe/stripe-js';



function ViewBook() {
  const [modalStatus, setModalStatus] = useState(false)
  const [books, setBooks] = useState({})
  const [token, setToken] = useState({})

  const { id } = useParams()
  const bookDetails = async (id) => {
    const result = await viewBookApi(id)
    setBooks(result.data)
    console.log(result)
  }

  console.log(books);

  const makePayment = async () => {
    const reqBody = {
      bookDetails: books
    }
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await makePaymentApi(reqBody, reqHeader)
    console.log(result);
    const sessionId = result.data.sessionId
    console.log(sessionId);

    // stripe object instance to load stripe page in frontend
    const stripe = await loadStripe('pk_test_51Rsoov0kHvyZSdAqxmCGDFa5c1TcSXLzLBamcfD0476GpRWbbo8HiA6Xp2fq2BfQWVwC7mzAWBdwejDxjkTsDZNy00deb5jH1K');

    // to redirect
    const response = stripe.redirectToCheckout({
      sessionId: sessionId
    })

    if (response.error) {
      alert('something went wrong')
    }

  }

  useEffect(() => {
    bookDetails(id)

    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  }, [])

  return (
    <>
      <Header />
      <div className='m-5 border border-gray-100 shadow w-330 h-3/6 p-5'>
        <div className='md:grid grid-cols-[1fr_5fr] '>
          <div>
            <img src={books.imageUrl} alt="" className='' />
          </div>
          <div className='md:ms-15'>
            <div className='md:flex justify-end'>
              <FontAwesomeIcon icon={faEye} onClick={() => { setModalStatus(true) }} className='text-gray-400' />
            </div>
            <div className='md:text-center'>
              <h1 className=' text-2xl font-bold'>{books.title}</h1>
              <p className='mt-2 text-blue-500 text-sm'>{books.author}</p>
            </div>
            <div className='md:grid grid-cols-3 gap-3 mt-15'>
              <div>
                <p className='font-bold'>Publisher: {books.publisher}</p>
                <p className='font-bold mt-2'>Seller Mall: {books.userMail}</p>
              </div>
              <div>
                <p className='font-bold'>Language: {books.language} </p>
                <p className='font-bold mt-2'>Real Price: $ {books.price}</p>
              </div>
              <div>
                <p className='font-bold'>No.of pages: {books.no_ofpages}</p>
                <p className='font-bold mt-2'>ISBN : {books.isbn}</p>
              </div>

            </div>
            <p className='mt-15 font-semibold text-justify'>
              {books.abstract}
            </p>
            <div className='mt-15 md:flex justify-end'>
              <button type='button' className='rounded px-3 py-2 bg-blue-700 text-white me-5'> <FontAwesomeIcon icon={faArrowRightToBracket} /> back</button>
              <button onClick={makePayment} type='button' className='rounded px-3 py-2 bg-green-700 text-white'>buy ${books.dprice}</button>
            </div>
          </div>
        </div>
      </div>


      {modalStatus && <div className="relative z-10" aria-labelledby="dialog-title" role="dialog" aria-modal="true">

        <div className="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>

        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex md:min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <div className="relative transform overflow-hidden rounded bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-3xl ">
              <div className="bg-white ">
                <div className='bg-gray-900 p-4 flex justify-between'>
                  <h1 className='text-xl text-white'>Book Photos</h1>
                  <FontAwesomeIcon onClick={() => setModalStatus(false)} icon={faXmark} className='fa-2x text-white' />
                </div>
                <div className='p-4'>
                  <h1 className='text-blue-500'><FontAwesomeIcon icon={faCamera} className='me-3' />Camera Click of the Book in the Hand of the Seller </h1>
                  <div className='md:flex gap-2'>
                    {books?.uploadImgs?.map((item) => (
                      <img src={`${serverUrl}/imageUploads/${item.filename}`} className='mx-2 mt-2 md:mt-0' alt="no image" style={{ width: "250px", height: "200px" }} />
                    ))
                    }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>}

      <Footer />
    </>
  )
}

export default ViewBook