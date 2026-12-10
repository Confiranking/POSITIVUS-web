"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
// import Link from "next/link"
import { Space } from "./Navbar"
import illustration from "@/app/Images/Illustration.png"
import companyLogo1 from "@/app/Images/Company logo.png"
import companyLogo2 from "@/app/Images/Company logo (2).png"
import companyLogo3 from "@/app/Images/Company logo (3).png"
import companyLogo4 from "@/app/Images/Company logo (5).png"
import companyLogo5 from "@/app/Images/Company logo (4).png"
import companyLogo6 from "@/app/Images/Company logo (6).png"



export default function Hero() {

    return (
        <section id="hero" className="w-full max-w-full mx-auto px-8 md:px-10 pt-35 md:pt-45">

            <div className={`${Space.className} flex  flex-col md:flex-row justify-between md:items-center self-center `}>
                <div className="  flex flex-col  gap-8.5">
                    <p className="text-5xl font-medium leading-normal">
                        Navigating the  <br />digital landscape <br /> for success
                    </p>
                    <p className="text-lg hidden md:flex ">
                        Our digital marketing agency helps businesses <br /> grow and succeed online
                        through a range of  <br />services including SEO, PPC, social media marketing, <br />
                        and content creation.
                    </p>

                    <button  className=" hidden md:flex bg-black text-white rounded-[14px] px-6 py-4 w-fit cursor-pointer"><Link href="#consult">Book a consultation</Link></button>
                </div>

                <Image className="self-center pt-4 md:pt-0 " src={illustration} alt="illustration image" />

                <div className="flex md:hidden flex-col gap-8.5">
                    <p className="text-lg">
                        Our digital marketing agency helps businesses <br /> grow and succeed online
                        through a range of  <br />services including SEO, PPC, social media marketing, <br />
                        and content creation.
                    </p>

                    <button className="   bg-black text-white rounded-[14px] px-6 py-4 w-full md:w-fit cursor-pointer">Book a consultation</button>
                </div>




            </div>




            <div className="pt-10  grid grid-cols-3  md:grid-cols-6  justify-between text-black  gap-10  ">
                <Image className=" z-[-1] grayscale " src={companyLogo1} alt="company-Logo" />
                <Image className=" z-[-1] brightness-0" src={companyLogo2} alt="company-Logo" />
                <Image className=" z-[-1] brightness-0 opacity-75" src={companyLogo3} alt="company-Logo" />
                <Image className=" z-[-1] brightness-0" src={companyLogo5} alt="company-Logo" />
                <Image className=" z-[-1] brightness-0 opacity-60" src={companyLogo4} alt="company-Logo" />

                <Image className=" z-[-1] brightness-0 opacity-50" src={companyLogo6} alt="company-Logo" />
            </div>



        </section>
    )
}