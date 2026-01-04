import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import AddJob from './AddJob'
import { viewJobListAPI } from '../service/allAPI'

function Dashboard() {
  const [allJobs, setAllJobs] = useState([])

  useEffect(() => {
      getJobList()
    }, [])

  const getJobList = async () => {
  
      try {
        const result = await viewJobListAPI()
        // console.log(result);
        if (result.status == 200) {
          // console.log(result.data);
          setAllJobs(result.data)
        }
      } catch (error) {
        console.log(error);
      }
    }

    const total = allJobs?.length
    const totalSelected = allJobs?.filter(item=>item.status == "Selected").length
    const totalRejected = allJobs?.filter(item=>item.status == "Rejected").length
    const totalScheduled = allJobs?.filter(item=>item.status == "Interview scheduled").length

  return (
    <div className='bg-linear-to-r  from-stone-800  to-black text-white'>
      {/* header */}
      <div className=' p-3 '>
        <Link to={'/'} className="font-semi-bold ">MY CAREER LOG</Link>
      </div>
      <h1 className="text-center text-4xl font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent">OVERVIEW OF YOUR CAREER PROGRESS</h1>
      <div className='flex justify-center items-center py-10'>
        <AddJob/>
        <Link to={'/jobs'} className=' bg-green-950 px-2 py-3 rounded hover:bg-emerald-950 ms-10 '>View Application list</Link>
      </div>
      <h1 className='text-2xl text-center mb-10 text-gray-300'>Track Your Progress Progress Today..</h1>
      
      <div className="md:grid grid-cols-4 md:px-30 gap-5 pb-10 ">
        <div className=" mb-5 md:mb-0  bg-indigo-950  p-5 shadow rounded text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-blue-900">
          <h1>Total no. of Applications</h1>
          <p className='text-3xl mt-5'>{total}</p>
        </div>
        <div className=" mb-5 md:mb-0 bg-yellow-400 p-5 shadow rounded text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-green-900">
          <h1>Total no. of Interview Scheduled Applications</h1>
          <p className='text-3xl'>{totalScheduled}</p>
        </div>
        <div className=" mb-5 md:mb-0 bg-emerald-950 p-5 shadow rounded text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-green-900">
          <h1>Total no. of Selected Applications</h1>
          <p className='text-3xl mt-5'>{totalSelected}</p>
        </div>
        <div className=" mb-5 md:mb-0 bg-red-950   p-5 shadow rounded text-center transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-red-900">
          <h1>Total no. of Rejected Applications</h1>
          <p className='text-3xl mt-5'>{totalRejected}</p> 
        </div>
      </div>


    </div>
  )
}

export default Dashboard