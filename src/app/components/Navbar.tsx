"use client"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect, useRef } from "react"
import { Space_Grotesk } from "next/font/google"
import Logo from "@/app/Images/Logo.svg"
import { text } from "stream/consumers"
import { createPortal } from "react-dom"
export const Space = Space_Grotesk({

    subsets: ['latin'],
    weight: "variable"
})


const links = [
    { label: 'About us', href: "#hero" },
    { label: 'Services', href: "#services" },
    { label: 'Use cases', href: "#cases" },
    { label: 'Pricing', href: "#contact" },
    { label: 'Blog', href: "#blog" }

];



export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [isActive, setIsActive] = useState("#hero")


    

    // TO AVOID ERROR ON USE SERVER cause it doesn't know what document.body means, IT'S ONLT KNOWN ON USE CLIENT. 
    // THAT IS WHY IT'S TRUE ON USEEFFECT CAUSE USEEFFECT ONLY WORKS ON USE CLIENT.
    const [mounted, setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
    }, []);


    
    // FOR GETTING THE EXACT NAVHEIGHT TO USE ON NAVLINKS OVERLAY****************************
    const navRef = useRef<HTMLElement>(null);
    const [navHeight, setNavHeight] = useState(0)

    useEffect(()=>{
        if(navRef.current){
            setNavHeight(navRef.current.getBoundingClientRect().height);
        }
    },[])




    // INTERSECTION OBSERVER
    useEffect(() => {

        const pageObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setIsActive(`#${entry.target.id}`)
                }
            })

        }, {
            rootMargin: "-45% 0px -50% 0px",
            threshold: 0
        }
        )


        links.forEach((link) => {
            const id = link.href.replace("#", "")
            const el = document.getElementById(id)
            if (el) pageObserver.observe(el)
        })

        return () => pageObserver.disconnect()


    }, [])
    return (


        <div className="w-full max-w-full  mx-auto  pt-9 lg:pt-13 fixed bg-white z-50">


            <nav className="  flex items-center justify-between px-6 md:px-10  lg:px-20 text-lg z-50 ">
                <Image src={Logo} alt="logo-image" className=" " />

                <div className={`${Space.className}  flex gap-10  items-center xl:flex hidden min-[1032px]:hidden  text-lg`}>
                    {links.map((link) => {
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={(() => {
                                    setIsActive(link.href)
                                    setIsOpen(false)
                                })}
                                className={`${isActive === link.href ? "px-2 py-1 rounded-lg border-b-2 border-[#B9FF66] bg-[#B9FF66]" : "border-none"} `}>
                                {link.label}
                            </Link>

                        )
                    })}
                    <button className=" hidden md:flex px-6 py-4 border rounded-[14px] cursor-pointer">Request a quote</button>

                </div>




                <button className="xl:hidden text-black  " onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 ">
                        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>) :
                        (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fillRule="evenodd" d="M3 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 5.25Zm0 4.5A.75.75 0 0 1 3.75 9h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 9.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Zm0 4.5a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0  1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                        </svg>
                        )}
                </button>
            </nav>



            {/* FOR OVERLAY NAVLINKS */}
            {mounted && createPortal(
                <>
                    <div className={`${isOpen ? "translate-x-0" : "translate-x-full "}
                                    xl:hidden  transition-transform duration-500 ease-in-out pt-20 
                                    fixed  left-0 w-full h-screen bg-white/80  backdrop-blur-sm z-40 `}
                                    style={{top:navHeight}}>



                        {/* ******************************the navlinks on overlay*************************************8 */}

                        <div className={`${Space.className} flex flex-col gap-5 items-center `}>
                            {links.map((link) => {
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={(() => {
                                            setIsActive(link.href)
                                            setIsOpen(false)
                                        })}
                                        className={`${isActive === link.href ? " border-b-2 border-[#B9FF66]" : "border-none"} `}>
                                        {link.label}
                                    </Link>

                                )
                            })}

                            <button className="  px-8 py-5 border rounded-[14px] w-[231px] h-[68px] cursor-pointer "
                                onClick={(() => { setIsOpen(false) })}>Request a quote</button>


                        </div>


                    </div>
                </>,
                document.body
            )}

        </div>)
}