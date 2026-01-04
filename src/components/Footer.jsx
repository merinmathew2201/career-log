import React from 'react'
import { FaEnvelope, FaInstagram, FaLinkedin, FaPhone, FaPhoneAlt } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <div className='h-[900px] md:h-[360px] bg-black text-white '>
      <div className='md:grid grid-cols-4 '>
        <div className='ps-10 pt-10 md:pe-0 pe-10'>
          <h1 className="text-2xl font-bold my-5">ABOUT US</h1>
          <p className="text-justify">MyCareerLog helps individuals track their job applications, monitor progress, manage notes, and stay organized throughout the hiring process. It brings all your career-related activities into one simple, structured dashboard so you can focus on growing your career.</p>
        </div>
        {/* links */}
        <div className=" md:ps-40 ps-10 pt-10 flex flex-col ">
          <h1 className="text-xl font-bold my-5">QUICK LINKS</h1>
          <Link to={'/'}>Home</Link>
          <Link to={'/dashboard'}>Dashboard</Link>
          <Link to={'/addjob'}>AddJob</Link>
          <Link to={'/jobs'}>Jobs</Link>
        </div>
        {/* resources */}
        <div className="md:ps-30 ps-10 pt-10">
          <h1 className="text-xl font-bold my-5">RESOURCES</h1>
          <p className='cursor-pointer'>FAQs</p>
          <p className='cursor-pointer'>Privacy Policy</p>
          <p className='cursor-pointer'>Terms & Conditions</p>
        </div>
  
        {/* contact */}
        <div className="pt-10 md:ps-20 ps-10">
          <h1 className="text-xl font-bold my-5">CONTACT</h1>
          <p className='flex items-center'><FaEnvelope className='me-2'/> support@mycareerlog.com</p>
          <p className='flex items-center'><FaPhoneAlt className='me-2'/>+91 9587413684</p>
          <div className='flex my-3 '>
            <FaInstagram className='me-2'/>
            <FaXTwitter className='me-2'/>
            <FaLinkedin/>
          </div>
        </div>
      </div>
      <hr className='my-5 mx-10 text-gray-400 ' />
      <p className="text-center">© 2025 MyCareerLog. All Rights Reserved</p>
    </div>
  )
}

export default Footer