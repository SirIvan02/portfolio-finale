"use client"
import React, {useEffect, useRef} from 'react'
import { useState } from 'react'
import { gsap } from 'gsap';

function Footer() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null);
  const textRef = useRef(null);

  const linksRef = useRef(null);

  useEffect(() => {
    gsap.from(menuRef.current, {
      y: 300,
      opacity: 0,
      duration: 1,
      ease : "elastic.out(1, 0.6)",
    });
    gsap.from(textRef.current,{
      y: 500,
      opacity: 0,
      duration: 1,
      ease : "elastic.out(1, 0.6)",
    });
  },[]);
  

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
    console.log("Menu Cliccato");
        // Animazione dei link senza max-height
    if (!isMenuOpen) {
      gsap.fromTo(
        linksRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" }
      );
    }
  }


  return (
    <div ref={menuRef} className="py-2 pl-2 pr-4 md:pr-8 rounded-2xl md:rounded-[20px] bg-[#151419] border border-[#1B1B1E] fixed left-4 md:left-1/2 right-4 md:right-auto md:-translate-x-1/2 bottom-4 md:bottom-6 md:w-[700px] z-50 overflow-hidden">
     <div ref={linksRef}  className={`${isMenuOpen ? "flex" : "hidden"} flex-col gap-4 mb-4`}>
      <nav className="flex flex-col gap-4 m-4 text-white">
        <a className=' flex items-center gap-5 group cursor-pointer' ref={textRef} href=""><div className='w-10 h-10 bg-white rounded-lg'></div> <h1 className='font-bold tex'>Link1</h1></a>
        <a className=' flex items-center gap-5 group cursor-pointer' ref={textRef} href="">Link2</a>
        <a className=' flex items-center gap-5 group cursor-pointer' ref={textRef} href="">Link3</a>  
      </nav>
     <div className="pb-4">
      <div className="h-px rounded bg-white/20"></div>
     </div>
     </div>
     <div className="flex items-center gap-4 md:gap-5">
      <div className="h-[60px] w-[60px] md:h-[80px] md:w-[80px] rounded-lg md:rounded-xl overflow-hidden relative">
       <video src='/emoji.mov' autoPlay={true} muted={true} loop={true} playsInline className="absolute top-[52%] left-[47%] -translate-x-1/2 -translate-y-1/2 h-full w-full scale-140"></video>
      </div>
      <div className="flex flex-col gap-1.5 md:gap-2 w-[250px] sm:w-[500px] relative">
        <a className="md:text-lg font-semibold text-neutral-100 uppercase">Ivan Camassa</a>
        <div className="flex justify-center items-center h-4 md:h-4.5 overflow-hidden relative w-full">
          <div className="absolute left-0 h-full w-10 bg-linear-to-r from-neutral-900/95 to-neutral-900/0 z-10"></div>
          <div className="absolute right-0 h-full w-10 bg-linear-to-l from-neutral-900/95 to-neutral-900/10 z-10"></div>
         <div className="flex overflow-hidden">
          <p className="text-[10px] md:text-xs tracking-widest text-neutral-300 uppercase whitespace-nowrap pr-1.5 animate-[marquee_30s_linear_infinite] ">"Creative Design Engineer, Awwwards Stalker, Product Builder, Next.js Enthusiast,</p> 
          <p className="text-[10px] md:text-xs tracking-widest text-neutral-300 uppercase whitespace-nowrap pr-1.5 animate-[marquee_30s_linear_infinite] ">"Creative Design Engineer, Awwwards Stalker, Product Builder, Next.js Enthusiast,</p> 
         </div>
       </div>
      </div> 
      {isMenuOpen ? (
        <svg onClick={toggleMenu} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x w-7 h-7  text-neutral-100 hover:text-neutral-400 transition-all duration-300 cursor-pointer" arialabel="Close menu" role="button" aria-expanded="true" aria-controls="navigation-menu"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
      ) : (
        <svg onClick={toggleMenu} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu w-7 h-7 text-neutral-100 hover:text-neutral-400 transition-all duration-300 cursor-pointer" aria-label="Open menu" role="button" aria-expanded="false" aria-controls="navigation-menu"><path d="M4 12h16"></path><path d="M4 18h16"></path><path d="M4 6h16"></path></svg>
      )}
     </div>
    </div>
  )
}

export default Footer