import React, { createContext, useState } from 'react'

export const adminProfUpdateContext = createContext("")
export const userProfUpdateContext = createContext("")

function ContextShare({children}) {

    // data to be shared
    const [adminProfile,setAdminProfile]=useState({})
    const [userProfileStatus,setUserProfileStatus]=useState({})

  return (
    <>
    <adminProfUpdateContext.Provider value={{adminProfile,setAdminProfile}}>
      <userProfUpdateContext.Provider value={{userProfileStatus,setUserProfileStatus}}>
        {children}
        </userProfUpdateContext.Provider>
    </adminProfUpdateContext.Provider>
    </>
  )
}

export default ContextShare