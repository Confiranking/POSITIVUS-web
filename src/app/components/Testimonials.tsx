"use client"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Space } from "./Navbar"
import bubble from "@/app/Images/Cases-images/Bubble.svg"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Swiper as SwiperType } from "swiper"
import {Autoplay} from "swiper/modules"









export default function Testimonials() {
    const [mySwiper, setMySwiper] = useState<SwiperType | null>(null);
    return (
        <section id="pricing" className=" ">
            <div className="w-full max-w-full mx-auto px-1 xl:px-25 mt-20 ">
                <div className={`${Space.className}    rounded-3xl py-12  px-4 `}>


                    <div className="flex flex-col md:flex-row gap-10 items-center mt-15 md:px-4 pb-20">
                        <p className=" p-2 text-2xl bg-[#B9FF66] rounded-[7px] ">Testimonials</p>
                        <p className="text-[18px] ">Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services</p>
                    </div>



                    {/* **********************************************carousel 3 boxes***************************************** */}
                    <div className="rounded-3xl py-12  bg-[#191A23] px-4 ">


                        <Swiper modules={[Autoplay, Pagination]}
                        autoplay = {{
                            delay:0,
                            disableOnInteraction:true
                        }}
                        speed={3000}
                        loop ={true}


                            slidesPerView={1}
                            spaceBetween={20}
                            navigation={true}
                            pagination={{ clickable: true }}
                            // loop={true}
                            onSwiper={setMySwiper}
                            centeredSlides={true}
                            className="swiper "
                        >




                            {/* <div className="flex flex-col xl:flex-row gap-10 pt-20 items-center justify-center  rounded-4xl"> */}

                            <SwiperSlide className="">

                                <div className="flex  flex-col justify-center items-center w-full  ">
                                    <div className="relative ">
                                        <Image className="absolute  " src={bubble} alt="bubble image " />

                                        <div className="relative  md:px-10 md:py-8 px-6 py-1 ">
                                            <p className=" text-white text-[10px] md:text-[16px] ">"We have been working with Positivus for the past year and have <br className="hidden md:flex" />seen a
                                                significant increase in website traffic and leads as a result <br className="hidden md:flex" /> of their efforts. The team is professional, responsive, and
                                                truly cares <br className="hidden md:flex" /> about the success of our business. We highly recommend Positivus <br className="hidden md:flex" /> to
                                                any company looking to grow their online presence."
                                            </p>
                                        </div>


                                    </div>

                                    <div className="pt-15 md:pt-25 ">
                                        <p className="text-[#B9FF66]  ">John Smith</p>
                                        <p className="text-white">Marketing Director of XYZ corp</p>
                                    </div>
                                </div>
                            </SwiperSlide>




                            <SwiperSlide>
                                <div className="flex  flex-col justify-center items-center w-full">
                                    <div className="relative ">
                                        <Image className="absolute  " src={bubble} alt="bubble image  " />

                                        <div className="relative md:px-10 md:py-8 px-6 py-1 ">
                                            <p className="text-base text-[10px] md:text-[16px]  text-white">"We have been working with Positivus for the past year and have <br className="hidden md:flex" />seen a
                                                significant increase in website traffic and leads as a result <br className="hidden md:flex" /> of their efforts. The team is professional, responsive, and
                                                truly cares <br className="hidden md:flex" /> about the success of our business. We highly recommend Positivus <br className="hidden md:flex" /> to
                                                any company looking to grow their online presence."</p>
                                        </div>


                                    </div>
                                    <div className="md:pt-25 pt-15">
                                        <p className="text-[#B9FF66] ">John Smith</p>
                                        <p className="text-white">Marketing Director of XYZ corp</p>
                                    </div>
                                </div>
                            </SwiperSlide>




                            <SwiperSlide>
                                <div className="flex  flex-col justify-center items-center w-full ">
                                    <div className="relative">
                                        <Image className="absolute " src={bubble} alt="bubble image " />

                                        <div className="relative  md:px-10 md:py-8 px-6 py-1 ">
                                            <p className="text-base text-[10px] md:text-[16px]  text-white">"We have been working with Positivus for the past year and have <br className="hidden md:flex" />seen a
                                                significant increase in website traffic and leads as a result <br className="hidden md:flex" /> of their efforts. The team is professional, responsive, and
                                                truly cares <br className="hidden md:flex" /> about the success of our business. We highly recommend Positivus <br className="hidden md:flex" /> to
                                                any company looking to grow their online presence."</p>
                                        </div>


                                    </div>
                                    <div className="md:pt-25 pt-15">
                                        <p className="text-[#B9FF66]">John Smith</p>
                                        <p className="text-white">Marketing Director of XYZ corp</p>
                                    </div>
                                </div>
                            </SwiperSlide>



                            {/* </div> */}
                        </Swiper>
                        {/* arrows */}

                        <div className="text-white flex items-center justify-between px-8 xl:px-90 ">
                            <button onClick={() => mySwiper?.slidePrev()} className="left-0 ">
                                <ArrowLeft />
                            </button>

                            <button onClick={() => { console.log("clicked"), mySwiper?.slideNext() }} className=" 
                              right-0 pointer-events-auto">
                                <ArrowRight /> </button>
                        </div>



                    </div>
                </div>
            </div>
        </section>
    )
}