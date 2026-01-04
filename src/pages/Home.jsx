import React from 'react'
import { Link } from 'react-router-dom'
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaChartSimple, FaMagnifyingGlassChart } from "react-icons/fa6";
import { TiTick } from "react-icons/ti";
import { FaFileAlt, FaPlusCircle } from 'react-icons/fa';

function Home() {
  AOS.init();
  return (
    <div className='bg-linear-to-r  from-stone-800  to-black text-white overflow-hidden'>
      {/* header */}
      <div className=' p-3 flex justify-between items-center'>
        <Link to={'/'} className="font-semi-bold ">MY CAREER LOG</Link>
        {/* <div >
          <Link to={'/'} className='me-4 hover:underline '>HOME</Link>
          <Link to={'/'} className='me-4 hover:underline '>ABOUT</Link>
          <Link to={'/'} className='me-4 hover:underline '>FEATURES</Link>
          <Link to={'/'} className=' hover:underline '>CONTACT</Link>
        </div> */}
        
      </div>
      {/* landing */}
      <div className='md:grid grid-cols-2 items-center  p-5'>
        <div className='md:px-30 p-10 md:py-10'>
          <h1 data-aos="fade-right" data-aos-duration="3000" className="text-5xl font-bold mb-5 ">TRACK YOUR <span className='bg-linear-to-r from-rose-600 to-blue-600 bg-clip-text text-transparent text-shadow-md '>CAREER JOURNEY</span> WITH CONFIDENCE</h1>
          <Link to={'/dashboard'} className='bg-black px-3 py-2 rounded-xl border border-gray-800 hover:bg-stone-900'>Get Started</Link>
        </div>
        <div>
          <img  style={{borderRadius:"5%"}} src="https://www.shutterstock.com/image-illustration/vibrant-3d-glass-curves-colorful-600nw-2471502743.jpg" alt="" />
        </div>

      </div>
      {/* features */}
      <h1 className="text-4xl text-center mt-20 my-10 font-bold bg-linear-to-r from-red-900 to-blue-600 bg-clip-text text-transparent" >Why MyCareerLog?</h1>
      <div className="md:grid grid-cols-3 md:px-30 gap-10 pb-10">
          <div className='shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <h1 className="text-xl font-semibold flex justify-center items-center "><FaMagnifyingGlassChart className="me-2 w-6 h-6 " />Track Every Application</h1>
            <p className='mt-5 text-stone-300'>Store job role, company name, platform, and date applied all in one place</p>
          </div>
          <div className='shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <h1 className="text-xl font-semibold flex justify-center items-center"><FaChartSimple className="me-2 w-6 h-6 "/>Monitor Interview Progress</h1>
            <p className='mt-5 text-stone-300'>Record every stage outcome and know where you stand instantly</p>
          </div>
          <div className='shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <h1 className="text-xl font-semibold flex justify-center items-center"><TiTick className="me-2 w-6 h-6 "/>Improve Your Chances</h1>
            <p className='mt-5 text-stone-300'>Write improvement notes to upgrade your performance for the next interview</p>
          </div>
      </div>
      {/* overview */}
      <h1 className="text-4xl text-center mt-20 my-10 font-bold bg-linear-to-r from-red-900 to-blue-600 bg-clip-text text-transparent" >A Simple Way to Manage Your Career</h1>
      <p data-aos="fade-down" data-aos-duration="2000" className='text-justify md:px-30 text-xl text-gray-400 '>MyCareerLog helps you stay organized and focused throughout your job search journey. Instead of juggling spreadsheets, notes, and reminders, everything is brought together in one simple dashboard. You can log applications, track their progress, add notes, and reflect on outcomes, giving you clarity and control at every stage. With a clear view of where you’ve applied and what’s next, MyCareerLog turns a stressful process into a structured and confident career journey.</p>

      {/* steps */}
      <h1 className="text-4xl text-center mt-20 my-10 font-bold bg-linear-to-r from-red-900 to-blue-600 bg-clip-text text-transparent" >Your Career Journey in  Simple Steps</h1>
      <div data-aos="fade-right" data-aos-duration="3000" className="md:grid grid-cols-4 md:px-30 pb-10 gap-10">
          <div className='relative shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <span className="absolute -top-3 -left-3 h-10 w-10 rounded-full text-xl bg-linear-to-r from-red-900 to-blue-600 text-white  font-bold flex items-center justify-center">1</span>
            <h1 className="mt-3 font-bold flex justify-center items-center "><FaPlusCircle className="me-2 w-4 h-4 " />Add Applications</h1>
            <p className='mt-5 text-stone-300 text-justify'>Users can log every job they apply for by entering details like company name, role, date, and application status.</p>
          </div>
          <div className='relative shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <span className="absolute -top-3 -left-3 h-10 w-10 rounded-full text-xl bg-linear-to-r from-red-900 to-blue-600 text-white  font-bold flex items-center justify-center">2</span>
            <h1 className=" font-bold flex justify-center items-center mt-3 "><FaChartSimple className="me-2 w-4 h-4 " />Track Application Status</h1>
            <p className='mt-5 text-stone-300 text-justify'>Easily update each application as it moves through stages like applied, interview, offer, or rejected.</p>
          </div>
          <div className='relative shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <span className="absolute -top-3 -left-3 h-10 w-10 rounded-full text-xl bg-linear-to-r from-red-900 to-blue-600 text-white  font-bold flex items-center justify-center">3</span>
            <h1 className="mt-3 font-bold flex justify-center items-center "><FaFileAlt className="me-2 w-4 h-4 " />Stay Organized</h1>
            <p className='mt-5 text-stone-300 text-justify'>Store interview notes, reminders, and important dates so nothing gets missed.</p>
          </div>
          <div className='relative shadow-md rounded p-5 border border-stone-800 text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-stone-900'>
            <span className="absolute -top-3 -left-3 h-10 w-10 rounded-full text-xl bg-linear-to-r from-red-900 to-blue-600 text-white  font-bold flex items-center justify-center">4</span>
            <h1 className="mt-3 font-bold flex justify-center items-center "><FaMagnifyingGlassChart className="me-2 w-6 h-6 " />Analyze Your Journey</h1>
            <p className='mt-5 text-stone-300 text-justify'>Get a clear overview of your job search progress and understand where you’re succeeding.</p>
          </div>
      </div>

      {/* CTA */}
      <h1 className='text-center text-2xl mt-5 '>Start organizing your career journey today</h1>
      <div className='text-center py-5'>
        <Link to={'/dashboard'} className='bg-linear-to-r from-red-900 to-blue-600 text-white px-3 py-2 rounded'>Start Tracking</Link>
      </div>


      
    </div>
  )
}

export default Home