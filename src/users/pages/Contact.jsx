import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/pages/Footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLocation, faMessage, faPen, faPhone } from '@fortawesome/free-solid-svg-icons'

function Contact() {
  return (
    <>
    <Header/>
    <div className="px-6 md:px-20 py-10">
      {/* Title */}
      <h2 className="text-center text-2xl font-semibold">Contacts</h2>
      <p className="text-center text-gray-600 max-w-3xl mx-auto mt-3">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ratione, officia delectus
        consequuntur, dicta libero magni omnis architecto voluptas culpa praesentium ipsum
        assumenda quae dolor, nihil rerum fugit expedita corrupti. Optio maiores fuga, modi vel
        accusantium magnam ex, ratione aliquam eius odit consequatur earum, itaque nulla labore
        veritatis quis aut atque!
      </p>

      {/* Icons Row */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 mt-10">
        <div className="flex items-center gap-3">
          <FontAwesomeIcon icon={faLocation} className="text-xl text-gray-700" />
          <p className="text-gray-700">123 Main Street, Apt 4B, Anytown, CA 91234</p>
        </div>
        <div className="flex items-center gap-3">
          <FontAwesomeIcon icon={faPhone} className="text-xl text-gray-700" />
          <p className="text-gray-700">+91 9874561230</p>
        </div>
        <div className="flex items-center gap-3">
          <FontAwesomeIcon icon={faMessage} className="text-xl text-gray-700" />
          <p className="text-gray-700">Bookstore@gmail.com</p>
        </div>
      </div>

      {/* Form & Map */}
      <div className="m-15 grid grid-cols-1 md:grid-cols-2 gap-20">
        {/* Form */}
        <div className="bg-gray-100 p-6 rounded shadow">
          <h3 className="font-semibold mb-4">Send me Message</h3>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <input
              type="email"
              placeholder="Email ID"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
            />
            <textarea
              placeholder="Message"
              rows="4"
              className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-gray-400"
            ></textarea>
            <button
              type="submit"
              className="bg-gray-800 text-white py-2 px-4 rounded flex items-center justify-center gap-2 hover:bg-gray-900"
            >
              Send <FontAwesomeIcon icon={faPen} />
            </button>
          </form>
        </div>

        {/* Map */}
        <div className="w-full">
          <iframe
            src="https://www.openstreetmap.org/export/embed.html?bbox=76.2673%2C9.9312%2C76.3673%2C9.9912&layer=mapnik"
            className="w-full h-full border-0 rounded"
            allowFullScreen
            loading="lazy"
            title="map"
          ></iframe>
        </div>
      </div>
    </div>
    <Footer/>
    </>
  )
}

export default Contact