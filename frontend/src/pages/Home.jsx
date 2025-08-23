import { useEffect } from 'react'
import ShortForm from '../components/ShortForm'
import { useNavigate } from 'react-router-dom'


export const Home = () => {
  const navigate = useNavigate()
  useEffect(() => {
    const token = localStorage.getItem('jwttoken')
    if (token) {
      navigate('/dashboard')
    }
  }, [])
  return (
    <div className='min-h-screen sm:min-h-[80vh] mx-auto px-4 lg:px-20  container'>
      <div className='my-8 md:my-30 items-center justify-center flex flex-col-reverse lg:flex-row gap-4'>
        <div className='w-full md:w-1/2'>
          <ShortForm />
        </div>
        <div className='w-full md:w-1/2 text-center'>
          <h1 className='text-3xl sm:text-4xl font-semibold'>World's Most Favourate Url Shortener</h1>
          <h2 className='text-xl sm:text-2xl'>Consider Register for unlock more features.</h2>
        </div>
      </div>
    </div>
  )
}
