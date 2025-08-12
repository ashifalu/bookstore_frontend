import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faPlus } from '@fortawesome/free-solid-svg-icons'
import EditProfile from '../components/EditProfile'
import { toast, ToastContainer } from 'react-toastify'
import { addBookApi, addedBooksApi, deleteBookApi, purchasedBooksApi } from '../../services/allApi'
import { serverUrl } from '../../services/serverUrl'
import {userProfUpdateContext} from '../../context/ContextShare.jsx'


function Profile() {
  const [sellStatus, setSellStatus] = useState(true)
  const [bookStatus, setBooStatus] = useState(false)
  const [purchaseStatus, setPurchaseStatus] = useState(false)
  const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    publisher: "",
    language: "",
    no_ofpages: "",
    isbn: "",
    imageUrl: "",
    category: "",
    price: "",
    dprice: "",
    abstract: "",
    uploadImgs: [],

  })
  const [preview, setPreview] = useState("")
  const [token, setToken] = useState('')
  const [allUploadedImage, setAllUploadedImage] = useState([])
  const [addedBooks, setAddedBooks] = useState([])
  const [purchasedBooks, setPurchasedBooks] = useState([])
  const [deleteStatus, setDeleteStatus] = useState(false)
  const [userDetails,setUserDetails] = useState({
    username:"",
    bio:"",
    profile:""
  })

  const {userProfileStatus} = useContext(userProfUpdateContext)

  const handleUpload = (e) => {
    const fileArray = bookDetails.uploadImgs
    fileArray.push(e.target.files[0])
    setBookDetails({ ...bookDetails, uploadImgs: fileArray })
    // createobjecturl() for file covert to url
    const url = URL.createObjectURL(e.target.files[0])
    console.log(url);
    setPreview(url)
    const images = allUploadedImage
    images.push(url)
    setAllUploadedImage(images)
    console.log(allUploadedImage);

  }

  const handleReset = () => {
    setBookDetails({
      title: "",
      author: "",
      publisher: "",
      language: "",
      no_ofpages: "",
      isbn: "",
      imageUrl: "",
      category: "",
      price: "",
      dprice: "",
      abstract: "",
      uploadImgs: [],

    })
    setPreview('')
    setAllUploadedImage([])
  }

  const handleSubmit = async () => {
    const { title, author, publisher, language, no_ofpages, isbn, imageUrl, category, price, dprice, abstract, uploadImgs } = bookDetails
    if (!title || !author || !publisher || !language || !no_ofpages || !isbn || !imageUrl || !category || !price || !dprice || !abstract, uploadImgs.length == 0) {
      toast.info("Please fill the form completely")
    } else {
      // if there is an uploaded content the data should be send as form data.
      //  step 1) create an object for the formdata class

      const reqbody = new FormData()

      for (let key in bookDetails) {
        if (key != "uploadImgs") {
          reqbody.append(key, bookDetails[key])
        } else {
          bookDetails.uploadImgs.map((item) => {
            reqbody.append("uploadImgs", item)
          })
        }
      }

      const reqheader = {
        // bearer is the authorisation schema.basiclly using in jsonwebtoken token verification.other authorisation schema is basic
        "Authorization": `Bearer ${token}`
      }

      const result = await addBookApi(reqbody, reqheader)
      console.log(result);
      if (result.status == 200) {
        toast.success("Book added successfully")
      } else if (result.status == 401) {
        toast.warning(result.response.data)
      } else {
        toast.error("something went wrong")
      }
      handleReset()
    }
  }


  // to call addedBooksApi
  const allAddedBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await addedBooksApi(reqHeader)
    setAddedBooks(result.data);
    console.log(addedBooks);


  }

  // to call purchaseBooksApi
  const allPurchasedBooks = async (token) => {
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await purchasedBooksApi(reqHeader)
    setPurchasedBooks(result.data);
    console.log(purchasedBooks);

  }

// to delete book
const deleteBook =async(id)=>{
  const result = await deleteBookApi(id)
  if(result.status ==200){
    setDeleteStatus(!deleteStatus);
  }
  
}

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetails({
        username:user.username,
        bio: user.bio,
        profile: user.profile
      })
    }
  },[userProfileStatus])

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem('token')
      setToken(tok)
      if (bookStatus == true) {
        allAddedBooks(tok)
      } else if (purchaseStatus == true) {
        allPurchasedBooks(tok)
      }
    }

  }, [bookStatus,deleteStatus])

  return (
    <>
      <Header />
      <div>
        <div className='w-full h-50 bg-gray-900'></div>
        <div className='p-3 bg-white flex justify-center items-center' style={{ width: "230px", height: "230px", borderRadius: "50%", marginTop: "-130px", marginLeft: "70px" }}>
          <img className='' style={{ width: "200px", height: "200px", borderRadius: "50%" }} src={userDetails.profile==""? "https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg" : userDetails.profile.startsWith("https")? userDetails.profile :`${serverUrl}/imageUploads/${userDetails.profile}`} alt="" />
        </div>
        <div className='flex justify-between my-5 md:px-20 px-10'>
          <div className='flex justify-center'>
            <h1 className='text-3xl'>{userDetails.username}</h1><FontAwesomeIcon icon={faCircleCheck} className='ms-3 mt-2 text-blue-400' />
          </div>
          <div>
            <EditProfile />
          </div>
        </div>
        <p className='text-justify px-20 my-5 text-lg'>{userDetails.bio==""?"This user loves discovering and reading new books. Stay tuned for more updates!": userDetails.bio}</p>
        <div className='md:px-40'>

          <div className='flex justify-center items-center'>
            <p onClick={(e) => { setSellStatus(true); setBooStatus(false); setPurchaseStatus(false) }} className={sellStatus ? 'px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r' : 'px-4 py-3 border-b border-gray-300'}>Sell Book</p>
            <p onClick={(e) => { setSellStatus(false); setBooStatus(true); setPurchaseStatus(false) }} className={bookStatus ? 'px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r' : 'px-4 py-3 border-b border-gray-300'}>Book Status</p>
            <p onClick={(e) => { setSellStatus(false); setBooStatus(false); setPurchaseStatus(true) }} className={purchaseStatus ? 'px-4 py-3 text-blue-500 border-gray-300 border-l border-t border-r' : 'px-4 py-3 border-b border-gray-300'}>Purchase History</p>
          </div>
          {/* {sellbook} */}
          <div className=' w-100 md:w-300'>
          {sellStatus && <div className='p-0 md:p-10 '>
            <div className='bg-gray-200 w-full m-0 p-2 md:p-5 rounded'>
              <h1 className='text-center text-3xl font-medium'>Book Details</h1>
              <div className="grid grid-cols-2">
                <div className='my-10'>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.title} onChange={(e) => { setBookDetails({ ...bookDetails, title: e.target.value }) }} placeholder='Title' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.author} onChange={(e) => { setBookDetails({ ...bookDetails, author: e.target.value }) }} placeholder='Author' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.no_ofpages} onChange={(e) => { setBookDetails({ ...bookDetails, no_ofpages: e.target.value }) }} placeholder='No of Pages' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.imageUrl} onChange={(e) => { setBookDetails({ ...bookDetails, imageUrl: e.target.value }) }} placeholder='Image url' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.price} onChange={(e) => { setBookDetails({ ...bookDetails, price: e.target.value }) }} placeholder='Price' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.dprice} onChange={(e) => { setBookDetails({ ...bookDetails, dprice: e.target.value }) }} placeholder='Discount Price' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <textarea type="text" value={bookDetails.abstract} onChange={(e) => { setBookDetails({ ...bookDetails, abstract: e.target.value }) }} placeholder='Abstract' rows={8} className='p-2 bg-white w-full rounded'></textarea>
                  </div>
                </div>
                <div className='my-10 px-5'>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.publisher} onChange={(e) => { setBookDetails({ ...bookDetails, publisher: e.target.value }) }} placeholder='Publisher' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.language} onChange={(e) => { setBookDetails({ ...bookDetails, language: e.target.value }) }} placeholder='Language' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.isbn} onChange={(e) => { setBookDetails({ ...bookDetails, isbn: e.target.value }) }} placeholder='ISBN' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className="mb-3">
                    <input type="text" value={bookDetails.category} onChange={(e) => { setBookDetails({ ...bookDetails, category: e.target.value }) }} placeholder='Category' className='p-2 bg-white w-full rounded' />
                  </div>
                  <div className='flex items-center justify-center mt-10 flex-col'>
                    {!preview ? <label htmlFor="uploadBookImg">
                      <input onChange={(e) => handleUpload(e)} type="file" id='uploadBookImg' style={{ display: "none" }} />
                      <img src="https://cdn.pixabay.com/photo/2016/01/03/00/43/upload-1118929_1280.png" alt="" style={{ width: "200px", height: "200px" }} />
                    </label>
                      :
                      <img src={preview} alt="" style={{ width: "200px", height: "200px" }} />}
                    {preview && <div className='mt-10 flex items-center'>
                      {
                        allUploadedImage.map((item) => (
                          <img src={item} alt="" className='mx-2' style={{ width: "50px", height: "50px" }} />
                        ))
                      }


                      {allUploadedImage.length < 3 && <label htmlFor="uploadBookImg">
                        <input onChange={(e) => handleUpload(e)} type="file" id='uploadBookImg' style={{ display: "none" }} />
                        <FontAwesomeIcon icon={faPlus} className='p-2 shadow-lg bg-gray-300 border-white ms-4' />
                      </label>}
                    </div>
                    }
                  </div>
                </div>
              </div>
              <div className='flex justify-end'>
                <button onClick={handleReset} className='bg-amber-700 text-white px-5 py-3 rounded hover:border hover:border-amber-700 hover:text-amber-700  hover:bg-white'>Reset</button>
                <button onClick={handleSubmit} className='bg-green-700 text-white px-5 py-3 rounded hover:border hover:border-green-700 hover:text-green-700  hover:bg-white ms-4'>Submit</button>
              </div>

            </div>
          </div>}
          {/* {book status} */}
          {bookStatus && <div>

            {addedBooks?.length > 0 ?
              addedBooks.map((item) => (
                <div className='bg-gray-200 rounded my-10'>
                  <div className='md:grid grid-cols-[4fr_1fr]'>
                    < div className='p-10'>
                      <h1 className='text-2xl'>{item.title}</h1>
                      <h2 className='text-xl'>{item.author}</h2>
                      <h4 className='text-blue-500'>$ {item.dprice}</h4>
                      <p>{item.abstract}</p>
                      <div className='flex mt-5 gap-4'>
                        {item?.status == 'pending'? <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0pWjYez5ewsSXFW5982j1fEZVZKtALkZT5g&s" alt="" />: item?.status == 'approved'?
                        <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3AMDCSV4r0Kp9giezEkQhM2INX-wixjzIpA&s" alt="" />:
                        <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPKQJ1BHf5mMjF8qc2WgzwCunP-Al1QGcCag&s" alt="" />}
                      </div>
                    </div>
                    <div className='p-5'>
                      <img src={item.imageUrl} alt="" className='w-full' />
                      <div className='flex justify-end'>
                        <button onClick={()=>deleteBook(item?._id)} className='bg-red-500 px-3 py-2 text-white mt-4 rounded'>Delete</button>
                      </div>
                    </div>

                  </div>
                </div>
              ))
              :
              <div>
                <div className='flex item-center justify-center'>
                  <img className='w-50 h-50' src="https://i.pinimg.com/originals/1c/d3/1a/1cd31a1f11bdcd6dc6c977312c8baa50.gif" alt="" />
                </div>
                <p className='text-center text-xl mb-10'>No book Added yet..</p>
              </div>

            }
          </div>
          }



          {/* {purchase history} */}
          {purchaseStatus && <div>

            <div className='w-full md:mx-20 md:my-10 border border-gray-100'>
              {purchasedBooks?.length>0 ?
              purchasedBooks.map((item)=>(
                <div className='bg-gray-200 rounded'>
                <div className='md:grid grid-cols-[4fr_1fr]'>
                  <div className='p-10'>
                    <h1 className='text-2xl'>{item?.title}</h1>
                    <h2 className='text-xl'>{item?.author}</h2>
                    <h4 className='text-blue-500'>$ {item?.dprice}</h4>
                    <p>{item?.abstract}</p>
                    <div className='flex mt-5 gap-4'>
                      {item?.status == "pending"? <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0pWjYez5ewsSXFW5982j1fEZVZKtALkZT5g&s" alt="" />: item?.status == 'approved'?
                      <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3AMDCSV4r0Kp9giezEkQhM2INX-wixjzIpA&s" alt="" />:
                      <img className='w-20 h-20' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPKQJ1BHf5mMjF8qc2WgzwCunP-Al1QGcCag&s" alt="" />}
                    </div>
                  </div>
                  <div className='p-5'>
                    <img src={item?.imageUrl} alt="" className='w-full' />
                    <div className='flex justify-end'>
                    </div>
                  </div>

                </div>
              </div>
              ))
              :
              <div>
              <div className='flex item-center justify-center'>
                <img className='w-50 h-50' src="https://i.pinimg.com/originals/1c/d3/1a/1cd31a1f11bdcd6dc6c977312c8baa50.gif" alt="" />
              </div>
              <p className='text-center text-xl mb-10'>No book Purchased yet..</p>
            </div>
                }
            </div>

          </div>}
          </div>
        </div>
      </div>
      <ToastContainer position='top-center' theme='colored' autoClose={2000} />

      <Footer />
    </>
  )
}

export default Profile