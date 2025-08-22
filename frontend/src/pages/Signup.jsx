import { useState } from "react"
import Input from "../components/Input"
import Button from "../components/Button"
import { Link, useNavigate } from "react-router-dom"
import { Loader } from 'lucide-react'
import axios from '../lib/axios'
import { toast, ToastContainer } from "react-toastify"

function Signup() {
    const navigate = useNavigate()
    const [isLoading, setIsLoading] = useState(false)
    const [inputs, setInputs] = useState({
        Name: "",
        Email: "",
        Password: ""
    })

    async function handleSubmit(e) {
        e.preventDefault()
        console.log(inputs)
        try {
            setIsLoading(true)
            const res = await axios.post('/auth/register', {
                name: inputs.Name,
                email: inputs.Email,
                password: inputs.Password
            })
            const token = res.data.token
            localStorage.setItem('jwttoken', token)
            toast.info('Signup Success!');
            setTimeout(() => {
                navigate('/dashboard')
            }, [1000])

        } catch (error) {
            toast.info(`${error.response.data}`);
        } finally {
            setIsLoading(false)
        }
    }

    function handleChange(e) {
        console.log(e.target.name)
        console.log(e.target.value)
        setInputs((inputs) => ({ ...inputs, [e.target.name]: e.target.value }))
    }
    return (
        <div className="h-screen flex flex-col items-center justify-center">
            <h1 className="text-2xl my-2 sm:text-3xl font-semibold">ShortUrl Signup</h1>
            <form onSubmit={handleSubmit} className="md:min-w-lg rounded-md p-4 bg-white/10 flex flex-col">
                <Input name="Name" placeholder={"Jhon Doe"} value={inputs.Name} onChange={handleChange} />
                <Input name="Email" placeholder={"Jhondoe@gmail.com"} value={inputs.Email} onChange={handleChange} />
                <Input name="Password" type="password" placeholder={"password"} value={inputs.Password} onChange={handleChange} />
                <Button disabled={isLoading}>{isLoading && <Loader className="inline mx-1 animate-spin" size={20} />} Signup</Button>
                <p className="text-center mt-1">Already have an account? <Link className="underline text-blue-300" to={'/login'}>Login</Link></p>
            </form>
            <ToastContainer />
        </div>
    )
}

export default Signup