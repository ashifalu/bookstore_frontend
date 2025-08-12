
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Auth from './pages/Auth'
import AllBook from './users/pages/AllBook'
import Contact from './users/pages/Contact'
import Careers from './users/pages/Careers'
import ViewBook from './users/pages/ViewBook'
import Profile from './users/pages/Profile'
import PageNotFound from './pages/PageNotFound'
import Preloader from './components/pages/Preloader'
import { useEffect, useState } from 'react'
import AdminHome from "./admin/pages/AdminHome"
import AdminBooks from "./admin/pages/AdminBooks"
import AdminCareers from "./admin/pages/AdminCareers"
import AdminSettings from "./admin/pages/AdminSettings"
import PaymentSuccessfull from './users/pages/PaymentSuccessfull'
import Paymenterr from './users/pages/Paymenterr'



function App() {
  const [isLoading,setIsLoading] = useState(false);

  useEffect(()=>{
    setTimeout(()=>{
      setIsLoading(true)
    },5000)
  },[])

  return (
    <>
      <Routes>
        <Route path='/' element={isLoading?<LandingPage/>:<Preloader/>}/>
        <Route path='/login' element={<Auth/>}/>
        <Route path='/register' element={<Auth register/>}/>
        <Route path='/all-books' element={<AllBook/>}/>
        <Route path='/careers' element={<Careers/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/view-book/:id' element={<ViewBook/>}/>
        <Route path='/profile' element={<Profile/>}/>
        <Route path='/payment-success' element={<PaymentSuccessfull/>}/>
        <Route path='/payment-error' element={<Paymenterr/>}/>

        {/* path for admin pages */}
  <Route path="/admin-home" element={<AdminHome/>}/>
   <Route path="/admin-books" element={<AdminBooks/>}/>
    <Route path="/admin-careers" element={<AdminCareers/>}/>
     <Route path="/admin-setting" element={<AdminSettings/>}/>



        <Route path='*' element={<PageNotFound/>}/>
      </Routes>
    </>
  )
}

export default App
