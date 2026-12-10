"use client"


import Image from "next/image"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Space } from "./Navbar"
import Arrow1 from "@/app/Images/illustration images/Arrow 1.svg"
import ArrowBlack from "@/app/Images/illustration images/Arrow 1 copy.svg"
import illustration1 from "@/app/Images/illustration images/illustration1.png"
import illustration2 from "@/app/Images/illustration images/illustration2.png"
import illustration3 from "@/app/Images/illustration images/Illustration 3.png"
import illustration4 from "@/app/Images/illustration images/illustration4.png"
import illustration5 from "@/app/Images/illustration images/Illustration5.png"
import illustration6 from "@/app/Images/illustration images/Illustration6.png"
import frame from "@/app/Images/illustration images/Frame 19.png"

export default function Services() {

    return (
        <section id="services" className="w-full max-w-full mx-auto px-8 md:px-20 pt-20 md:pt-0 md:mt-50">
            <div className={`${Space.className}`}>

                <div className="flex  flex-col md:flex-row gap-10 items-center">
                    <p className="bg-[#B9FF66] w-fit px-2  rounded-[7px] text-3xl font-medium">Services</p>
                    <blockquote className="text-sm">
                        At our digital marketing agency, we offer a range of services to
                        <br />     help businesses grow and succeed online. These services include:

                    </blockquote>



                </div>

                {/* 6 BOXES******************************************* */}
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-[25px] lg:gap-[40px]  w-full max-w-full  mx-auto mt-30  ">

                    {/* shadow-[0_8px_30px_rgba(0,0,0,0.40)] */}
                    <div className="  flex justify-between gap-5 shadow-[0_10px_0_-1px_rgba(0,0,0,1)] items-center  bg-[#F3F3F3] border rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto">

                        <div className="flex flex-col gap-[43px] md:gap-[93px]">
                            <div > <p className=" font-[500] bg-[#B9FF66]   rounded-[7px] text-lg md:text-2xl p-2 w-fit">Search engine</p>
                                <p className="bg-[#B9FF66]   rounded-[7px] text-lg md:text-2xl p-2 w-fit">optimization</p></div>

                            <div className="flex gap-2 items-center ">
                                <div className=" bg-[#191A23] rounded-full p-2">
                                    <Image className="z-[-1] " src={Arrow1} alt="up arrow" /></div>
                                <p>Learn more </p></div>
                        </div>



                        <Image className="" src={illustration1} alt="engine image" />
                    </div>







                    <div className=" flex justify-between  items-center 
 bg-[#B9FF66] border gap-5 rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto shadow-[0_10px_5px_-1px_rgba(0,0,0,1)] ">

                        <div className="flex flex-col gap-[43px] md:gap-[93px] ">
                            <div> <p className="bg-[#ffff]   text-lg md:text-2xl p-2 rounded-[7px] w-fit ">pay-per  click</p>
                                <p className="bg-[#ffff] rounded-[7px] text-lg md:text-2xl p-2 w-fit">advertising</p></div>

                            <div className="flex gap-2 items-center ">
                                <div className=" bg-[#191A23] rounded-full p-2"><Image className="z-[-1] " src={Arrow1} alt="up arrow" /></div>
                                <p>Learn more </p></div>
                        </div>



                        <Image className="" src={illustration2} alt="engine image" />
                    </div>






                    <div className=" flex justify-between  items-center 
 bg-[#191A23] border gap-5 rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto">

                        <div className="flex flex-col gap-[43px] md:gap-[93px] ">
                            <div> <p className=" w-fit rounded-[7px] bg-[#ffff] text-lg md:text-2xl p-2">Social </p>
                                <p className="bg-[#ffff]  w-fit rounded-[7px] text-lg md:text-2xl p-2">marketing</p>
                            </div>

                            <div className="flex gap-2 items-center ">
                                <div className=" color-black bg-[#ffff] rounded-full p-2"><Image className="z-[-1] " src={ArrowBlack} alt="up arrow" /></div>
                                <p className="text-white ">Learn more </p></div>
                        </div>



                        <Image className="" src={illustration3} alt="engine image" />
                    </div>






                    <div className=" flex justify-between  items-center 
 bg-[#F3F3F3] gap-5 border rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto shadow-[0_10px_5px_-1px_rgba(0,0,0,1)] ">

                        <div className="flex flex-col gap-[43px] md:gap-[93px] ">
                            <div> <p className="bg-[#B9FF66] text-lg md:text-2xl p-2 rounded-[7px] w-fit">Email</p>
                                <p className="bg-[#B9FF66] text-lg md:text-2xl p-2 runded-[7px] w-fit ">marketing</p></div>

                            <div className="flex gap-2 items-center ">
                                <div className=" bg-[#191A23] rounded-full p-2"><Image className="z-[-1] " src={Arrow1} alt="up arrow" /></div>
                                <p>Learn more </p></div>
                        </div>



                        <Image className="" src={illustration4} alt="engine image" />
                    </div>








                    <div className=" flex justify-between  items-center 
 bg-[#B9FF66] border gap-5 rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto shadow-[0_10px_5px_-1px_rgba(0,0,0,1)] ">

                        <div className="flex flex-col gap-[43px] md:gap-[93px] ">
                            <div> <p className="bg-[#ffff] text-lg md:text-2xl p-2 rounded-[7px] w-fit">Content</p>
                                <p className="bg-[#ffff] text-lg md:text-2xl p-2 rounded-[7px] w-fit">Creation</p></div>

                            <div className="flex gap-2 items-center ">
                                <div className=" bg-[#191A23] rounded-full p-2"><Image className="z-[-1] " src={Arrow1} alt="up arrow" /></div>
                                <p>Learn more </p></div>
                        </div>



                        <Image className="" src={illustration5} alt="engine image" />
                    </div>








                    <div className=" flex justify-between  items-center 
 bg-black border gap-5 rounded-4xl p-8 md:p-11.5 w-full max-w-[600px] mx-auto">

                        <div className="flex flex-col gap-[43px] md:gap-[93px] ">
                            <div> <p className="bg-[#B9FF66] text-lg md:text-2xl p-2 rounded-[7px] w-fit ">Analytics and </p>
                                <p className="bg-[#B9FF66] text-lg md:text-2xl p-2 rounded-[7px] w-fit">Tracking</p></div>

                            <div className="flex gap-2 items-center ">
                                <div className=" bg-[#ffff] rounded-full p-2"><Image className="z-[-1] " src={ArrowBlack} alt="up arrow" /></div>
                                <p className="text-white">Learn more </p></div>
                        </div>



                        <Image className="" src={illustration6} alt="engine image" />
                    </div>

                </div>


                {/* grid-cols-2 ****************************** */}

                <div className=" lg:relative flex flex-col items-center gap-[120px] 
lg:flex-row bg-[#F3F3F3] rounded-[45px] mt-15 px-8 md:px-15 py-10 mx-auto   ">


                    <div className="flex flex-col gap-6.5">
                        <p>Let's make things happen</p>
                        <p>Contact us today to learn more about how our digital <br />marketing
                            services can help your business grow <br /> and succeed online.</p>

                        <button className="bg-black text-white px-10 py-5 rounded-xl w-fit  cursor-pointer">Get your free proposal</button>
                    </div>


                    <Image className="lg:absolute lg:right-0 lg:top-0  lg:h-80 lg:w-auto" src={frame} alt="frame-image " />
                </div>
















            </div>

        </section>
    )
}