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
        <nav>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/blog/19">Blog 19</Link></li>
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li onClick={goGoogle}><button>google</button></li>
        </nav>
    )
}