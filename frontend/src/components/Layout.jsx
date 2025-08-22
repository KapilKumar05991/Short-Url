import { Outlet } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify';
import Navbar from './Navbar'
import Footer from './Footer'

export const Layout = () => {
  return (
    <div>
      <Navbar/>
      <Outlet/>
      <Footer/>
      <ToastContainer/>
    </div>
  )
}
