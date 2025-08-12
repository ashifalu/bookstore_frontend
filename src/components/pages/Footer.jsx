import { faFacebook, faInstagram, faLinkedin, faXTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faHeart } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Footer() {
  return (
    <>
    <div>
        <div className="md:grid grid-cols-3 bg-gray-900 md:p-10 p-5 text-white">
            <div>
                <h3 className='text-2xl'>About Us</h3>
                <p className='mt-3 text-justify'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Fugiat ex facilis sapiente, est, odit accusantium modi laborum placeat laboriosam maiores dolores alias quam corporis mollitia neque cupiditate ea suscipit. Voluptatibus?</p>
            </div>
            <div className='flex justify-center'>
                <div>
                    <h3 className='text-2xl'>News Letter</h3>
                    <p className='mt-4' >stay updated with latest trend</p>
                    <div className='flex mt-4'>
                        <input type="text" placeholder='Email Id' className='bg-white p-2 placeholder:text-gray-400' />
                        <button className='bg-amber-400 py-2 px-3 text-black'><FontAwesomeIcon icon={faArrowRight} /></button>
                    </div>
                </div>
                
            </div>
            <div>
                <h3 className='text-2xl'>Follow Us</h3>
                <p className='mt-4' >Let us be social</p>
                <div className='flex gap-2 mt-3'>
                    <FontAwesomeIcon icon={faInstagram} />
                    <FontAwesomeIcon icon={faXTwitter}/>
                    <FontAwesomeIcon icon={faFacebook}/>
                    <FontAwesomeIcon icon={faLinkedin}/>
                </div>
            </div>
        </div>
        <div className='bg-black p-2 text-center'>
            <p className='text-white' style={{fontSize:'10px'}}>Copyright © 2023 All rights reserved | This website is made <span className='text-amber-300'><FontAwesomeIcon icon={faHeart} className='mx-1'/></span>by Ashima</p>
        </div>
    </div>
    </>
  )
}

export default Footer