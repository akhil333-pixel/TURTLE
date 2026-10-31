import React from 'react'
import Borderline from '../../components/Borderline'


const Aboutus = () => {
  return (
    <div className='w-screen h-screen bg-zinc-950 flex flex-col'>

    <div className='w-full h-3/4 flex flex-raw'>
        <div className='w-1/2 h-full flex justify-center items-center  '>
        <h1 className='lg:text-9xl font-extralight'>ABOUT</h1>
            <div className='w-0.5 h-full bg-[var(--border-primary)] lg:ml-9'>
            </div>
        </div>


        <div className='w-1/2 h-full flex flex-col gap-5 justify-center items-center relative'>
        <h1 className='text-[15px] font-extralight'>
            <span className='text-shadow-yellow-500 '>who we are?</span>
            <br></br>
            <br></br>
            Turtle is a community of developers,<br/>
            builders and learners who believe in<br></br>
            learning publicly and growing together.
            <br></br>
            <br></br>
            We share projects, progress and ideas <br></br>
            to become better every day.</h1>
        <h3 className='absolute right-8 top-[250px] rotate-90 origin-right text-[12px] font-extralight tracking-wide'>━━━━ GROW TOGETHER ━━━━━━━━━</h3>
        </div>
        </div>


        <div className='w-full h-1/4  flex flex-row justify-between items-center p-10 '>
        <h1> 10+ 
            <br></br>
            MEMBERS
        </h1>
        <Borderline/>

        <h1> 100+ 
            <br></br>
            PROJECTS
        </h1>
        <Borderline/>

        <h1> 200+ 
            <br></br>
            PROGRESS POSTED
        </h1>

        </div>



    </div>
  )
}

export default Aboutus