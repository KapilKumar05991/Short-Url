import { Copy, Copyright, CopyrightIcon, Link2, Mail } from "lucide-react"
import { Link } from "react-router-dom"

function Footer() {
    return (
        <footer id="footer" className="py-2 bg-white/20">
            <div>
                <p className="flex gap-2 items-center justify-center">
                    <Mail className="inline" size={20}/> Enquiry: <a href="mailto:kapilkumar05991@gmail.com">shorturl@gmail.com</a>
                </p>
                <p className="flex gap-2 items-center justify-center">
                    <Link2 size={20}/> Visit: <Link to="/">http://shorturl.com</Link>
                </p>
            </div>
            <div className="flex items-center justify-center">All <CopyrightIcon className="inline mx-1.5" size={18}/> rights reserved {new Date().getFullYear()}</div>
        </footer>
    )
}

export default Footer