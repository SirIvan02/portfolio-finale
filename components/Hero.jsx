"use client"
import { motion ,useScroll}  from "motion/react"
import Navbar from './Navbar';
import { gsap,SplitText, ScrollTrigger } from "gsap/all";
import { useEffect, useRef } from "react";

function Hero() {
  const wrapper = useRef(null);
  const text = useRef(null);
  const split = useRef(null);

  useEffect(() => {
    if (!text.current) return;

    const split = new SplitText(text.current, {
      type: "chars"
    });

    gsap.from(split.chars, {
      xPercent: -100,
      opacity: 0,
      stagger: 0.05,
      ease: "power2.out",
      scrollTrigger: {
        trigger: wrapper.current,
        start: "top top",
        end: "+=2000",
        scrub: true,
        pin: true
      }
    });

    return () => {
      split.revert(); // cleanup
    };
  }, []);

  return (
    <div className='p-8 relative min-h-screen overflow-hidden'>
      <Navbar/>
    
    <div className=' h-2/3'>
      <div className="text-center flex">
        <h3 ref={text} className="whitespace-nowrap gap-2 left">
          The containerAnimation property allows us to create ScrollTriggered animations within a container that's animated horizontally. It's like having nested ScrollTriggers!
        </h3>
      </div>
    </div>




     <div className='hidden sm:flex bottom-0 left-0 right-0 w-full absolute justify-between'>
      <div className=''>
        <h1 className='font-black uppercase -rotate-90'>scroll</h1>
       </div>
       <div className="opacity-25 font-extrabold text-3xl leading-none text-right p-6">
        <div>
          <span className="ml-">I</span>
          <span className="ml-3">V</span>
        </div>
        <div>
          <span className="">A</span>
          <span className="ml-1">N</span>
        </div>
       </div>
     </div>
    </div>
  )
}

export default Hero