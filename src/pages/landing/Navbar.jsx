import React from 'react'
import turtlelogo from '../../assets/turtle.png'
import { CiMenuBurger } from "react-icons/ci";



const Navbar = () => {
  return (
    <div>
              <div className='w-full h-32 flex flex-raw  justify-between '>
                <div className='h-40 w-50  p-0 hidden lg:flex'>
                  <img src={turtlelogo}
                  className=''></img>
                  <h1 className='font-light size-7 absolute top-[100px] left-15'>TURTLE</h1>
                </div>
        
                <div className='w-130 h-full flex flex-raw justify-evenly p-10 gap-16 hidden lg:flex '>
                <h1 className='font-light size-7'>HOME</h1>
                <h1 className='font-light size-6' >ABOUT </h1>
                <h1 className='font-light size-7'>MEMBERS</h1>
                <h1 className='font-light size-7'>JOIN</h1>
                </div>
                <div>
                  <CiMenuBurger className='text-3xl text-[var(--text-primary)] ml-4 absolute top-11 lg:hidden '></CiMenuBurger>
                </div>
        
                <div className='flex gap-5 p-10 flex lg:flex'>
                  <button  className='w-20 h-10 rounded border border-[var(--border-primary)] bg-[var(--card-primary)] text-[12px]'>JOIN</button>
                  <button className='w-20 h-10 rounded border border-[var(--border-primary)] bg-[var(--card-primary)] text-[12px] '>LOGIN</button>
                </div>
        
              </div>
    </div>
  )
}

export default Navbar