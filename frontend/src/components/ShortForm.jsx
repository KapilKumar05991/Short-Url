import { useState } from "react"
import Input from "../components/Input"
import Button from "../components/Button"
import { Link } from "react-router-dom"
import useAuthStore from "../store/authStore"
import { toast } from 'react-toastify'
import { CheckCircle, Loader, Loader2Icon } from "lucide-react"
import axios from "../lib/axios"

const api_url = import.meta.env.VITE_API_URL

function ShortForm() {
    const user = useAuthStore(state => state.user)
    const [isLoading, setIsLoading] = useState(false)
    const [shortUrl,setShortUrl] = useState('')
    const [inputs, setInputs] = useState({
        URL: "",
        Expire: "",
    })

    function copyClipboard (e) {
        e.preventDefault()
        navigator.clipboard.writeText(shortUrl)
        toast.info('Copied')
    }

    async function handleSubmit(e) {
        e.preventDefault()
        try {
            setIsLoading(true)
            setShortUrl('')
            const res = await axios.post('/short', {
                originalUrl: inputs.URL,
                expire: inputs.Expire,
                user: user?.id
            }, {
                headers: {
                    Authorization: `Berear ${localStorage.getItem('jwttoken')}`
                }
            })
            setShortUrl(`${api_url}/short/${res.data.shortId}`)
            toast.info('Created!')
        } catch (error) {
           const msg = error.status ? error.response.data: error.message
            toast.info(`${msg}`);
        } finally {
            setIsLoading(false)
        }
    }

    function handleChange(e) {
        setInputs((inputs) => ({ ...inputs, [e.target.name]: e.target.value }))
    }
    return (
        <div className="max-w-full flex flex-col items-center justify-center">
            <h1 className="my-2 text-3xl font-semibold">Short Urls Here</h1>
            <form onSubmit={handleSubmit} className="w-full md:max-w-lg rounded-md p-4 bg-white/10 flex flex-col">
                <Input name="URL" placeholder={"http://myfavouratewebsite.com"} value={inputs.URL} onChange={handleChange} />
                <Input name="Expire" required={false} type="datetime-local" value={inputs.Expire} onChange={handleChange} />
                <Button onClick={copyClipboard}>{shortUrl.length > 0 && <CheckCircle className="inline rounded-full bg-green-600" size={20} />} Copy</Button>
                <Input disabled={true} name="Short URL" placeholder={"http://short/xyz4fgip"} value={shortUrl} onChange={handleChange} />
                <Button disabled={isLoading}>{isLoading && <Loader className="animate-spin inline mx-2" size={20} />}Create</Button>
            </form>
        </div>
    )
}

export default ShortForm