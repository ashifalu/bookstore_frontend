import React, { useEffect, useState } from 'react'
import Header from '../users/components/Header'
import Footer from '../components/pages/Footer'
import { homeBookeApi } from '../services/allApi'
import { Link } from 'react-router-dom'

function LandingPage() {
  const [homeBooks, setHomeBooks] = useState([])

  const getHomeBooks = async () => {
    const result = await homeBookeApi()
    setHomeBooks(result.data)

  }

  useEffect(() => {
    getHomeBooks()
  }, [])

  return (
    <>
      <Header />
      <div className="relative h-[500px] w-full bg-cover bg-center bg-[url('https://static.vecteezy.com/system/resources/thumbnails/027/450/435/small_2x/open-book-on-a-wooden-table-with-blurred-library-background-eyelevel-view-photo.jpg')]">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/0 flex flex-col justify-center items-center text-white text-center p-4">
          <h1 className="text-4xl font-bold mb-4">Wonderful Gifts</h1>
          <p className="text-lg mb-6">Shop and Share Your Favorite Books</p>
          <div className="bg-white rounded-full px-4 py-2 shadow-md">
            <input
              type="text"
              placeholder="Search for books..."
              className="outline-none text-gray-700"
            />
          </div>
        </div>
      </div>
      <section className="py-12 text-center">
        <h2 className="text-xl font-semibold mb-2">NEW ARRIVALS</h2>
        <p className="text-gray-500 mb-6">Explore Our Latest Collection</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-6">
          {homeBooks.length > 0 ?
            homeBooks.map((item, index) => (
              <div key={index} className="bg-white shadow-md rounded-md p-4">
                <img
                  src={item.imageUrl}
                  alt="The Da Vinci Code"
                  className="w-full h-64 object-contain mb-4"
                />
                <h3 className="font-semibold">{item.title}</h3>
              </div>))
            :
            <div>
              <p>loading...</p>
            </div>
          }
        </div>
        <Link to={'/all-books'}><button className="mt-8 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
          Explore More
        </button></Link>

      </section>
      <section className="py-12 bg-gray-100 px-6 md:flex items-center gap-8">
        <div className="md:w-1/2 mb-6 md:mb-0">
          <h2 className="text-xl font-semibold mb-2">Featured Author</h2>
          <p className="text-gray-700 mb-4">Captivate with every word</p>
          <p className="text-gray-600">
            Author bio showcasing specialization, storytelling skills, and the books that fill our hearts. Their work opens a wide array of genres, from thrilling mysteries and romances to insightful non-fiction. Discover their work and dive into a world of imagination and discovery.
          </p>
        </div>
        <div className="md:w-1/2">
          <img
            src="https://media.licdn.com/dms/image/v2/D5612AQEOllDFGnceBg/article-cover_image-shrink_600_2000/B56Ze23MvQGQAQ-/0/1751119621279?e=2147483647&v=beta&t=l_zAYMvSEBImVCf_6LGJeMU4SKTAlgjqRvKXuPSYF0s"
            alt="Featured Author"
            className="rounded-lg shadow-md w-full object-cover h-[300px]"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 text-center px-6">
        <h2 className="text-xl font-semibold mb-2">TESTIMONIALS</h2>
        <p className="text-gray-500 mb-6">See What Others Are Saying</p>
        <div className="max-w-2xl mx-auto bg-white shadow-md rounded-md p-6">
          <p className="text-gray-600 mb-4">
            "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos corporis repellendus reiciendis ea voluptas. Quia fugiat eaque, sed molestiae officiis nisi, doloremque error exercitationem neque cupiditate delectus laborum ipsa aut amet."
          </p>
          <p className="font-semibold text-blue-600">- Teresa Joseph</p>
        </div>
      </section>



      <Footer />

    </>
  )
}

export default LandingPage