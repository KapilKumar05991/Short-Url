import { Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function () {
    return (
        <div className="h-screen flex items-center justify-center">
            <h1 className="text-2xl text-center"><Wrench className='inline' size={20} /> Error 404: Page Not Found!! Go to <Link className='text-blue-400 underline' to={'/'}>Home</Link></h1>
        </div>
    )
}