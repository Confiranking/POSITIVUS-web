import Hero from "./components/Hero";
import Services from "./components/Services";
// import Cases from "./components/cases";
import UseCases from "./components/Usecases";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
//  import "./globals.css"

export default function Home() {
  return (

    <>
      <Hero />
      <Services />
      <UseCases/>
      <Testimonials />
      <Contact />
      <Footer/>
    </>
  )
}