"use client"

import Image from "next/image"
import { Space } from "./Navbar"
import illustation from "@/app/Illustration-for-contact.png"
import { useState, useEffect } from "react"
import { Span } from "next/dist/trace"


export default function Contact() {
    // const [buttonClicked, setIsButtonClicked] = useState(false)

    const [isSending, setIsSending] = useState(false)
    const [textButton, setTextButton] = useState("Send Message");
    const [popUp, setPopUp] = useState("")





    async function handleSubmit(event: any) {
        event.preventDefault();
        setIsSending(true);
        setTextButton("Sending...")


        const myForm = new FormData(event.target);
        myForm.set("access_key", "aeaf838e-d4dd-4cbc-8429-08782985a17b")


        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: myForm
            })

            const data = await res.json()


            if (data.success) {
                setIsSending(false)
                setTextButton("send Message")
                setPopUp("Successful")
                event.target.reset();


                setTimeout(() => {
                    setPopUp("")
                }, 8000);

            }

            else {

                setIsSending(false)
                setTextButton("Send Message")
                setPopUp("error")
            }

        }

        catch {
            setIsSending(false)
            setTextButton("Send Message")
            setPopUp("error")
        }

    }

    return (
        <section id="contact" className={`${Space.className} w-full max-w-full mx-auto px-4 md:px-25 pt-25 md:pt-35`}>
            <div className="">

                <div className="flex flex-col lg:flex-row gap-10 items-center mt-15 md:px-4 ">
                    <p className=" p-2 text-2xl bg-[#B9FF66] rounded-[7px] ">Contact Us</p>
                    <p className="text-[18px] ">Connect with Us: Let's Discuss Your Digital Marketing Needs</p>
                </div>


                <div className="bg-[#F3F3F3] mt-15 py-8 md:py-15 px-8 xl:pl-25 rounded-3xl flex flex-col lg:flex-row justify-between gap-10 items-center">
                    <div>


                        <form method="POST"
                            onSubmit={handleSubmit}>
                            <div className="flex gap-10 pb-10">
                                <div className=" flex justify-center gap-4">
                                    {/* ******************Radio inputs********* */}
                                    <input type="radio" name="purpose" className="appearance-none checked:bg-[#B9FF66] border-1 w-5 h-5  rounded-full cursor-pointer" />
                                    <label htmlFor="say hi">Say Hi</label>
                                </div>

                                <div className="flex justify-center gap-4">
                                    <input type="radio" name="purpose" className=" appearance-none checked:bg-[#B9FF66] w-5 h-5 rounded-full border-1 cursor-pointer " />
                                    <label htmlFor="get a quote">Get a Quote</label>
                                </div>

                            </div>

                            {/* *****************************************fields*********************************** */}

                            <div className="flex flex-col gap-2 ">


                                <label htmlFor="">Name</label>
                                <input type="text"
                                    name="name"
                                    placeholder="Name" className="mb-4  px-7 py-5 bg-white text-black md:w-lg outline-none 
                                     focus:border-lime-400 border-1  rounded-[14px] "
                                    required />


                                <label htmlFor="">Email*</label>
                                <input type="text"
                                    name="Email"
                                    placeholder="Email" className="mb-4  px-7 py-5 bg-white text-black md:w-lg outline-none 
                                     focus:border-lime-400 border-1  rounded-[14px] "
                                    required />


                                <label htmlFor="">Message*</label>
                                <textarea
                                    name="Message"
                                    placeholder="Message"
                                    className="mb-4  px-7 py-5 bg-white text-black md:w-lg outline-none 
                                     focus:border-lime-400 border-1 h-48 resize-none rounded-[14px] "
                                >
                                </textarea>

                                <button className={`${isSending ? "bg-grey-400" : "bg-black"} mt-5 text-[20px] font-bold bg-black max-w-lg rounded-2xl px-8 py-4 text-white cursor-pointer flex items-center justify-center gap-2`}
                                    type="submit">
                                    {textButton} {isSending && (<span className="w-6 h-6 border border-2 rounded-full border-white border-t-[#B9FF66] animate-spin"></span>)}</button>


                                {popUp === "Successful" && <p className="text-lime-600 text-lg pt-3 font-bold"> Sent Successfully!</p>}
                                {popUp === "error" && <p className="pl-2 text-red-400 text-lg pt-1">error, please check your internet connection</p>}


                            </div>
                        </form>
                    </div>


                    <Image src={illustation} alt="illustration image" className="hidden xl:flex" />
                </div>





            </div>
        </section>
    )
}