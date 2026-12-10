"use client"
import { Space } from "./Navbar"
import Image from "next/image"
// import logo from "@/app/Images/Logo.svg"
import footerIcon from "@/app/Images/Icons/Icon.svg"
import positivus from "@/app/Images/Icons/Positivus.svg"
import linkdinIcon from "@/app/Images/Icons/linkedin.svg"
import fbIcon from "@/app/Images/Icons/Social icon-facebook.svg"
import twitterIcon from "@/app/Images/Icons/Social icon.svg"
import Link from "next/link"
import { useState, useEffect } from "react"


export default function Footer() {



    const [isSending, setIsSending] = useState(false)
    const [textButton, setTextButton] = useState("Subscribe to news");
    const [popUp, setPopUp] = useState("")





    async function subscribe(event: any) {
        event.preventDefault();
        setIsSending(true);
        setTextButton("Subscribing...")


        const myForm = new FormData(event.target);
        myForm.set("access_key", "aeaf838e-d4dd-4cbc-8429-08782985a17b")

        myForm.append("subject", "New Subscriber from Footer")

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: myForm
            })

            const data = await res.json()


            if (data.success) {
                setIsSending(false)
                setTextButton("Subscribed!")
                setPopUp("Successful")
                event.target.reset();


                setTimeout(() => {
                    setTextButton("Subscribe to news")
                }, 4000);

            }

            else {

                setIsSending(false)
                setTextButton("Subscribe to news")
                setPopUp("error")
            }

        }

        catch {
            setIsSending(false)
            setTextButton("Subscribe to news")
            setPopUp("error")
        }

    }








    return (
        <section id="blog" className={`${Space.className} w-full mx-auto max-w-full  px-4 xl:px-25 mt-30`}>
            <div className="bg-[#191A23] px-4 md:px-15 py-10 rounded-2xl ">

                <div className="flex flex-col xl:flex-row gap-10 justify-between items-center">
                    <div className="flex gap-10 xl:gap-4">
                        <Image className="" src={footerIcon} alt="logo-image "></Image>
                        <Image className="" src={positivus} alt="logo-image "></Image>
                    </div>


                    <div className="text-white flex flex-col md:flex-row gap-4 md:gap-8 items-center  ">
                        <Link className="md:border-b-1" href="#hero">About Us</Link>
                        <Link className="md:border-b-1" href="#services">Services</Link>
                        <Link className="md:border-b-1" href="#cases">USe cases</Link>
                        <Link className="md:border-b-1" href="#pricing">Pricing</Link>
                        <Link className="md:border-b-1" href="#blog">Blog</Link>
                    </div>

                    <div className="flex gap-10">
                        <p className="text-lack bg-white w-fit rounded-full px-2 py-1 w-8 h-8 font-bold">in</p>
                        <Image src={fbIcon} alt="linkedin-icon"></Image>
                        <Image src={twitterIcon} alt="twitter-icon"></Image>
                    </div>
                </div>

                {/* ****************************************************************** */}

                <div className="pt-20 pb-15 flex flex-col xl:flex-row gap-10 xl:justify-between">
                    <div className="flex flex-col gap-5 text-white">
                        <p className="bg-[#B9FF66] py-2 px-4 w-fit text-black rounded-xl">Contact Us:</p>
                        <a className="text-white" href="mailto:Email: info@positivus.com">Email: info@positivus.com</a>
                        <a href="tel:5555678901">Phone: 555-567-8901</a>
                        <p>Address: 1234 Main St
                            Moonstone City, Stardust State 12345</p>
                    </div>


                    <div className="bg-[#292A32] py-15 px-10 rounded-xl">

                        <div className="flex flex-col gap-4">
                            <form method="POST"
                                onSubmit={subscribe}
                                className=" flex flex-col xl:flex-row gap-5">
                                <input className=" outline-none border-white  border-1 rounded-lg  focus:border-lime-400 text-white px-4 py-2 "
                                    type="email" name="email" id="" placeholder="Email" required />


                                <button className="bg-[#B9FF66] px-6 py-3 rounded-xl cursor-pointer flex items-center justify-center" type="submit">
                                    {textButton} {isSending && (<span className="w-6 h-6 border border-2 rounded-full border-black border-t-white animate-spin"></span>)}
                                </button>


                                {/* {popUp === "Successful" && <p className="text-lime-600 text-lg pt-3 font-bold"> Subscribed!</p>} */}

                            </form>
                            {popUp === "error" && <p className="pl-2 text-red-400 text-sm pt-1">error, please check your internet connection</p>}
                        </div>

                    </div>

                </div>


                {/* **************************************************************************** */}

                <div className="text-white flex  flex-col lg:flex-row gap-5 lg:gap-30 pt-10  md:border-t-1">
                    <p>&copy; {new Date().getFullYear()} Positivus. All Rights Reserved.</p>
                    <a className="w-fit border-b-1" href="">Privacy Policy</a>
                </div>






            </div>
        </section>
    )
}