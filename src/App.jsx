import User from './assets/nikhil_3.jpg';
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";;
import Exp1 from './assets/splunk.svg';
import Exp2 from './assets/buildspace.jpg';
import Exp3 from './assets/mhacks-9.png';
import { ConfettiButton } from "@/components/ui/confetti";
import { BlurFade } from "@/components/ui/blur-fade";



function App() {
  

  return (
    <>
    <BlurFade delay={0.5}>
      <section className="mt-12 max-w-2xl mx-auto">
        <div className="flex gap-14 items-center">
          <div>
            <h1 className='text-4xl font-black'>Hey, I am Nikhil ✋</h1>
            <p className='font-light text-lg mt-2'>Frontend Developer and an AI Enthusiast</p>
            {/* <div className="flex mt-3 gap-3">
              <a href="" className='text-xl'><FaTwitter /></a>
              <a href="" className='text-xl'><FaLinkedin /></a>
            </div> */}
          </div>
          <img src={User} className='h-40 w-40 object-cover rounded-full' alt="" />
        </div>
      </section>

      <section className="mt-12 max-w-2xl mx-auto">
            <h1 className='text-2xl font-black'>About Me</h1>
            <p className='mt-1 font-light text-neutral-500'>I am an <span className='underline text-black'>Application Engineer and Frontend Developer</span> with <span className='underline text-black'>4.5 years</span> of professional experience. I specialise in building scalable, user-centric web applications from the ground up.</p>
      </section>

      <section className="mt-12 max-w-2xl mx-auto">
            <h1 className='text-2xl font-black'>Work Experience</h1>
            <p className='mt-1 font-light text-neutral-500'>An Application Engineer & Frontend Developer with 4.5 years of experience building modern web apps</p>
            <div className="mt-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={Exp1} className='h-12 rounded-full' alt="" />
                  <div className="">
                    <h2 className='text-sm'>Splunk Technologies</h2>
                    <p className='text-xs'>Application Engineer</p>
                  </div>
                </div>
                <p className='text-neutral-500 text-sm font-light'>July 2025 - June 2026</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={Exp2} className='h-12 rounded-full' alt="" />
                  <div className="">
                    <h2 className='text-sm'>Build Space</h2>
                    <p className='text-xs'>Frontend Developer</p>
                  </div>
                </div>
                <p className='text-neutral-500 text-sm font-light'>July 2025 - June 2026</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <img src={Exp3} className='h-12 rounded-full' alt="" />
                  <div className="">
                    <h2 className='text-sm'>M Hacks 9</h2>
                    <p className='text-xs'>Website Developer</p>
                  </div>
                </div>
                <p className='text-neutral-500 text-sm font-light'>July 2025 - June 2026</p>
              </div>
            </div>
      </section>

      <section className="mt-12 mb-36 max-w-2xl mx-auto">
          <h1 className='text-2xl font-black'>Get in Touch</h1>
          <p className='font-light text-neutral-500'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iusto vero amet illum ipsa ut aliquam?</p>
          <div className="relative">
            <ConfettiButton className="mt-4 px-5 font-light rounded-full">Text me on Twitter</ConfettiButton>
          </div>
      </section>
    </BlurFade>
    </>
  )
}

export default App
