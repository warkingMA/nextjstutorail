"use client"
import Link from "next/link"
import { useRouter } from 'next/navigation'


export default function NavBar() {
    const router = useRouter()
    const goGoogle = () => {
        router.push("/about", {scroll});

        setTimeout(() => {
            router.back()

        }, 2000)
            
    }


    return(
        <nav className="p-6 bg-orange-100">
            <ul className="flex gap-x-4 justify-center">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/blog/19">Blog 19</Link></li>
                <li><Link href="/dashboard">Dashboard</Link></li>
                <li onClick={goGoogle}><button>google</button></li>
            </ul>
            
        </nav>
    )
}