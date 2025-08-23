import { BadgeCheck, Link as LinkIcon, Loader, RefreshCcw, Trash, Wrench } from "lucide-react"
import ShortForm from "../components/ShortForm"
import Button from "../components/Button"
import useAuthStore from "../store/authStore"
import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import axios from "../lib/axios"
import { toast } from "react-toastify"
const api_url = import.meta.env.VITE_API_URL


function Dashboard() {
    const { user, authenticate, error } = useAuthStore(state => state)
    const [urls, setUrls] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        const token = localStorage.getItem('jwttoken')
        if (!token) {
            navigate('/')
        }
        authenticate()
        fetchUserUrls()
    }, [])


    async function deleteUrl(id) {
        try {
            const res = await axios.delete(`${api_url}/short/${id}`, {
                headers: {
                    Authorization: `Berear ${localStorage.getItem('jwttoken')}`
                }
            })
            fetchUserUrls()
            toast.info(res.data)
        } catch (error) {
            const msg = error.status ? error.response.data : error.message
            toast.info(`${msg}`);
        }
    }
    async function fetchUserUrls() {
        try {
            const res = await axios.get(`${api_url}/short/urls`, {
                headers: {
                    Authorization: `Berear ${localStorage.getItem('jwttoken')}`
                }
            })
            setUrls(res.data.urls)
        } catch (error) {
            toast.info(error.message)
        }
    }
    if (error) {
        return (
            <div className="h-screen flex items-center justify-center">
                <h1 className="text-2xl text-center"><Wrench className='inline' size={20} /> Error 400: Something Went Wrong! Try <Link className="underline text-blue-400" to={'/login'}>Login</Link> Again </h1>
            </div>
        )
    }

    if (!user && !error) {
        return (
            <div className="h-screen flex items-center justify-center">
                <h1 className="text-2xl text-center"><Loader className="inline mb-1 animate-spin" size={30} /> Loading</h1>
            </div>
        )
    }
    return (
        <div className="min-h-screen sm:min-h-[80vh] my-20 container sm:px-10 md:px-12 lg:px-20 mx-auto">
            <h1 className="text-3xl px-20 text-center sm:text-left font-bold"><BadgeCheck className="inline mb-0.5 mx-2" size={23} />Hi {user.name}, Welcome Back</h1>
            <div className="grid px-4 gap-6 lg:grid-cols-2">
                <ShortForm />
                <div className="mb-10">
                    <h2 className="text-3xl py-2 flex gap-1.5 items-center font-semibold"><LinkIcon size={20} /> Your Recent Urls</h2>
                    <div className="border h-96 overflow-y-auto bg-white/10 rounded-sm">
                        <table className="w-full text-center table-fixed">
                            <thead className="sticky top-0 backdrop-blur-3xl">
                                <tr>
                                    <th className="py-2">Url</th>
                                    <th className="py-2">Short Url</th>
                                    <th className="py-2"><Button onClick={fetchUserUrls}><RefreshCcw className="hidden sm:inline mb-0.5 mx-1" size={18} />Refresh</Button></th>
                                </tr>
                            </thead>
                            <tbody>
                                {urls.map((url) => (
                                    <tr key={url._id} className="odd:bg-white/20">
                                        <td><a className="underline  text-sm break-all " href={url.url} target="_blank">{url.url}</a></td>
                                        <td><a className={`underline ${url.expireAt && Date.now() > new Date(url.expireAt) ? 'text-red-300' : 'text-blue-300'} text-sm break-all`} href={`${api_url}/short/${url.shortId}`} target="_blank">{api_url}/{url.shortId}</a></td>
                                        <td><Button onClick={() => { deleteUrl(url._id) }}><Trash className="hidden sm:inline mx-1 mb-0.5" size={20} />Delete</Button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard