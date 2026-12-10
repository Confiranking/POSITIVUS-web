"use client"
// import Link from "next/link"
import Image from "next/image"
import { Space_Grotesk } from "next/font/google"
import Arrow from "@/app/Images/illustration images/Arrow 1.svg"
import image1 from "@/app/Images/Cases-images/image1.png"
import image2 from "@/app/Images/Cases-images/iamge2.png"
import image3 from "@/app/Images/Cases-images/image3.png"
import image4 from "@/app/Images/Cases-images/image4.png"
import image5 from "@/app/Images/Cases-images/image5.png"
import image6 from "@/app/Images/Cases-images/image6.png"



export const Space = Space_Grotesk({

    subsets: ['latin'],
    weight: "variable"
})


export default function UseCases() {
    return (
        <section id="cases" className="">
            <div  className={`${Space.className} max-w-full w-full mx-auto mt-20 px-4 md:px-20 lg:px-25 `}>

                <div className="flex flex-col lg:flex-row gap-10 p-8 items-center ">
                    <p className="w-fit whitespace-nowrap  bg-[#B9FF66] p-2 rounded-[7px] text-lg lg:text-3xl ">case Studies</p>
                    <p className=" w-full">Explore Real-Life Examples of Our Proven Digital Marketing <br />Success through Our Case Studies</p>
                </div>



                {/* **************************************3 items******************************************  */}
                <div className="mt-20 flex flex-col xl:flex-row gap-10  lg:gap-16 bg-[#191A23]
 text-white rounded-[45px] lg:py-15 lg:px-17 px-8  py-8  items-center justify-center">


                    <div className="flex flex-col gap-5 mt-10 xl:border-r-1 lg:pr-8">
                        <blockquote className="text-[18px] ">For a local restaurant,
                            we implemented a targeted PPC campaign
                            that resulted in a 50% increase in website traffic and a 25% increase
                            in sales.</blockquote>
                        <div className="flex gap-4 items-center ">
                            <p className="text-[#B9FF66] "> Learm more </p>
                            <Image src={Arrow} alt="up arrow" /> </div>
                    </div>



                    <div className="flex flex-col gap-5  xl:border-r-1 lg:pr-8 w-full">
                        <blockquote className="text-[18px]">For a B2B software company, we   developed an SEO strategy
                            that  resulted in a first page ranking for key keywords and a 200%  increase in organic traffic.</blockquote>
                        <div className="flex gap-4 items-center ">
                            <p className="text-[#B9FF66] "> Learm more </p>
                            <Image src={Arrow} alt="up arrow" /> </div>
                    </div>



                    <div className="flex flex-col gap-5 w-full mx-auto ">
                        <blockquote className="text-[18px]">For a national retail chain, we created a social media  marketing
                            campaign that increased followers by 25% and  generated a 20% increase in online sales.</blockquote>
                        <div className="flex gap-4 items-center ">
                            <p className="text-[#B9FF66] "> Learm more </p>
                            <Image src={Arrow} alt="up arrow" /> </div>
                    </div>



                </div>

                {/* **************************************on working progress*******************************************/}


                <div className="flex flex-col lg:flex-row gap-10 items-center px-8 mt-20  ">
                    <p className="font-medium bg-[#B9FF66] p-2 rounded-[7px] text-lg lg:text-2xl w-fit whitespace-nowrap ">On Working Process</p>
                    <p className="">Step-by-Step Guide to Achieving Your Business Goals</p>
                </div>


                {/* *************************************************working progress 6 boxes************************************************** */}

                <div className=" mt-15 py-2 px-3 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#B9FF66]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center"> <p className="text-5xl font-bold">01</p>
                                <p className="text-lg md:text-2xl">Consultation</p></div>

                            <button className="bg-[#F3F3F3]  h-15 w-15 border-1 text-5xl rounded-full">-</button>
                        </div>

                        <p className="text-[18px] border-t-1 pt-8 hidden md:flex ">During the initial consultation, we will discuss your business goals and objectives, target audience,
                            and current marketing efforts. This will allow us to understand your needs and
                            tailor our services to best fit your requirements.</p>
                    </div>


                </div>




                <div className=" mt-15 py-2 px-3 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#F3F3F3]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center"> <p className="text-5xl font-bold">02</p>
                                <p className="text-lg md:text-2xl">Research and Strategy Development</p></div>

                            <button className="bg-[#F3F3F3] w-15 h-15 border-1 px-4 py-4 flex items-center rounded-full text-5xl justify-center">+</button>
                        </div>


                    </div>

                </div>





                <div className=" mt-15 py-2 px-3 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#F3F3F3]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center"> <p className="text-5xl font-bold">03</p>
                                <p className="text-lg md:text-2xl">Implementation</p></div>

                            <button className="bg-[#F3F3F3]  h-15 w-15 border-1 text-5xl rounded-full flex items-center p-4 justify-center">+</button>
                        </div>


                    </div>

                </div>






                <div className=" mt-15 py-2 px-3 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#F3F3F3]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center"> <p className="text-5xl font-bold">04</p>
                                <p className="text-lg md:text-2xl">Monitoring and Optimization</p></div>

                            <button className="bg-[#F3F3F3]  h-15 w-15 border-1 text-5xl rounded-full flex items-center p-4 justify-center">+</button>
                        </div>


                    </div>

                </div>





                <div className=" mt-15 p-1 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#F3F3F3]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center"> <p className="text-5xl font-bold">05</p>
                                <p className="text-lg md:text-2xl">Reporting and Communication</p></div>

                            <button className="bg-[#F3F3F3]  h-15 w-15 border-1 text-5xl rounded-full flex items-center p-4 justify-center ">+</button>
                        </div>


                    </div>

                </div>






                <div className=" mt-15 py-2 px-3 md:px-10 md:py-10 lg:py-10 lg:px-15 rounded-[45px] border-1 bg-[#F3F3F3]
 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]">

                    <div className="flex flex-col gap-10">
                        <div className="flex justify-between items-center ">
                            <div className="flex gap-6 items-center">
                                <p className="text-5xl font-bold">06</p>
                                <p className=" text-lg md:text-2xl">Continual development</p></div>

                            <button className="bg-[#F3F3F3]  h-15 w-15 border-1 text-5xl rounded-full flex items-center p-4 justify-center">+</button>
                        </div>


                    </div>

                </div>


                {/* ***************************************team Heading and sub heading******************************************** */}

                <div className="flex flex-col md:flex-row gap-10 items-center mt-15 md:px-4 ">
                    <p className=" p-2 text-2xl bg-[#B9FF66] rounded-[7px] ">Team</p>
                    <p className="text-[18px] ">Meet the skilled and experienced team behind our successful digital marketing strategies</p>
                </div>







                {/* **********************************************team 6 boxes****************************** */}

                <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-10 mt-20 rounded-[45px] items-center relative ">

                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9  lg:max-w-[361px] mx-auto">

                        <div className="flex  gap-4 items-center md:justify-between lg:justify-center px-4">
                            <Image src={image1} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">John Smith</p>
                                <p className="text-[18px] ">CEO and Founder</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5"> 10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy</div>

                    </div>





                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9  lg:max-w-[381px] mx-auto">

                        <div className="flex  gap-4 items-center justify-center px-4  md:justify-between lg:justify-center">
                            <Image src={image2} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">Jane Doe</p>
                                <p className="text-[18px] ">Director of Operations</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5"> 7+ years of experience in project management and team leadership. Strong organizational and communication skills</div>

                    </div>





                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9  lg:max-w-[381px] mx-auto">

                        <div className="flex  gap-4 items-center justify-center px-4  md:justify-between lg:justify-center">
                            <Image src={image3} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">Michael Brown </p>
                                <p className="text-[18px] ">Senior SEO Specialist</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5"> 5+ years of experience in SEO and content creation.
                            Proficient in keyword research and on-page optimization</div>

                    </div>




                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9  lg:max-w-[361px] mx-auto">

                        <div className="flex  gap-4 items-center justify-center px-4  md:justify-between lg:justify-center">
                            <Image src={image4} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">Emily Johnson </p>
                                <p className="text-[18px] ">PPC</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5"> 3+ years of experience in paid search advertising.
                            Skilled in campaign management and performance analysis
                        </div>

                    </div>





                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9  lg:max-w-[391px] mx-auto">

                        <div className="flex  gap-4 items-center justify-center px-4  md:justify-between lg:justify-center">
                            <Image src={image5} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">Brian Williams </p>
                                <p className="text-[18px] ">Social Media Specialist</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5"> 4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement</div>

                    </div>





                    <div className="gap-10 flex flex-col gap-5 shadow-[0_10px_5px_-1px_rgba(0,0,0,1)]
 border-1 rounded-[45px] px-6 py-9 lg:max-w-[361px] lg:mx-auto">

                        <div className="flex  gap-4 items-center justify-center px-4  md:justify-between lg:justify-center">
                            <Image src={image6} alt="john smith" />

                            <div className="flex flex-col self-end whitespace-nowrap">
                                <p className="text-[20px] font-bold">Sarah Kim  </p>
                                <p className="text-[18px] ">Content Creator</p>
                            </div>

                            <p className="text-[#B9FF66]  bg-black rounded-full items-center flex justify-center h-6 w-6 p-2  self-start ">in</p>

                        </div>
                        <div className=" border-t-1 pt-5">
                            2+ years of experience in writing and editing
                            Skilled in creating compelling, SEO-optimized content for various industries

                        </div>

                    </div>


                </div>

                <div className=" flex justify-end pr-25 pt-20">
                    <button className="  cursor-pointer bg-black text-white px-10 py-3 rounded-lg ">See all Items</button>
                </div>


            </div>
        </section>
    )
}