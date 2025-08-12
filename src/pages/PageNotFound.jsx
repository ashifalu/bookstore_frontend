import React from 'react'

function PageNotFound() {
  return (
    <div className='grid grid-cols-3 w-full m-10'>
        <div></div>
        <div className='flex justify-center items-center flex-col'>
            <img src="" alt=""  className='w-2/4'/>
            <div className='text-center'>
                <p>oh! no</p>
                <h1 className='text-5xl'>Look Like You Are Lost</h1>
                <p className='mt-3'>the page you are looking is not found</p>
            </div>
            <button className='mt-4 bg-blue-900 text-white px-4 py-3 hover:bg-white hover:border hover:border-blue-900 hover:text-blue-900'>Back Home</button>

        </div>
    </div>
  )
}

export default PageNotFound