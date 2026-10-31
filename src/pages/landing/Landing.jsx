import React from 'react'
import Navbar from '../landing/Navbar.jsx'
import { FaInstagram } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";



const Landing = () => {
  return (
    <div className='w-screen h-screen bg-gradient-to-b from-zinc-800 to-zinc-950 '>
      <Navbar></Navbar>
      <div className='w-full h-100  flex justify-center items-center'>
        <h1 className='font-bold text-7xl lg:text-[130px] font-[var(--primary-font)] absolute top-48'>TURTLE</h1>
        <div className='flex flex-raw justify-between w-80 absolute top-80  lg:w-100 font-light lg:absolute lg:bottom-54 lg:p-2 lg:gap-3'>
          <h2>LEARN TOGETHER</h2>
          <h2>GROW TOGETHER</h2>
          <h2>BUILD TOGETHER</h2>
        </div>
        <h3 className='absolute right-4 bottom-0 rotate-90 origin-right text-[12px] font-extralight tracking-wide'>━━━━ BEST COMMUNITY ━━━━━━━━━</h3>


        <div className='h-22 w-6  absolute left-5 bottom-10 flex flex-col justify-between'>
          <FaInstagram className='text-amber-50 size-5'></FaInstagram>
          <FaDiscord className='size-5 text-[var(--text-primary)]'> className='size-7 text-[]'</FaDiscord>
          <FaXTwitter className='size-5 text-[var(--text-primary)]'></FaXTwitter>
        </div>


      </div>


      
    </div>
  )
}

export default Landing