import { Link, useNavigate } from "react-router-dom"
import useAuthStore from "../store/authStore"
import { toast } from "react-toastify"

function Navbar() {
  const navigate = useNavigate()
  const {user,logout} = useAuthStore(state => state)
  function handleLogout() {
    logout()
    toast.info('Logout Success!')
    navigate('/')
  }
  return (
    <nav className="flex justify-between px-8 py-4 border-b bg-white/20">
      <span className="font-semibold text-xl">
        <Link className="flex items-center gap-1" to={'/'}>
          <img className="size-6" src="/short_logo.svg" alt="logo" /> ShortUrl
        </Link>
      </span>
      <div className="flex items-center gap-4">
        {user?<button onClick={handleLogout} className="hover:underline cursor-pointer underline-offset-4">Logout</button> :<Link className="hover:underline underline-offset-4" to={'/register'}>Register</Link>}
        <Link className="hidden sm:inline hover:underline underline-offset-4" to={'/'}>Home</Link>
        <a className="hover:underline underline-offset-4" href={'#footer'}>About</a>
      </div>
    </nav>
  )
}

export default Navbar