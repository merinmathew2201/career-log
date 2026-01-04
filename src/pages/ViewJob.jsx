import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Edit from '../components/Edit'
import { FaBackward } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { FaLocationDot, FaSuitcase } from "react-icons/fa6";
import { viewJobDetailsAPI } from '../service/allAPI';
import { TiTick } from "react-icons/ti";
import { FaXmark } from "react-icons/fa6";

function ViewJob() {
  const { id } = useParams()
  const [jobDetails, setJobDetails] = useState({})
  // console.log(jobDetails);

  useEffect(() => {
    getJobDetails()
  }, [])

  const getJobDetails = async () => {
    const result = await viewJobDetailsAPI(id)
    // console.log(result);
    try {
      if (result.status == 200) {
        setJobDetails(result.data)
      }
    } catch (error) {
      console.log(error);
    }

  }
  const progress = jobDetails.interviewProgress || {
  onlineAssessment: false,
  machineTest: false,
  technicalRound: false,
  managerialRound: false,
  hrRound: false,
};

  return (
    <div className='bg-linear-to-r  from-stone-800  to-black text-white pb-10'>
      {/* header */}
      <div className=' p-3 '>
        <Link to={'/'} className="font-semi-bold ">MY CAREER LOG</Link>
      </div>
      
      <div className="border border-gray-700 rounded-xl p-10  shadow  mx-20 mt-10">
        <h1 className="text-center text-4xl font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent">JOB APPLICATION DETAILS</h1>
        <div className="flex justify-end text-lg">
          <Edit jobDetails={jobDetails} setJobDetails={setJobDetails}/>
          <Link to={'/jobs'}><FaBackward className='ms-3 text-emerald-700' /></Link>

        </div>
        <div className="flex justify-center items-center mt-5">
          <h1 className='text-xl text-gray-300 flex items-center me-3'><FaBuilding className='me-3 text-indigo-900' /><span className='font-semibold'>Company Name :</span>{jobDetails.companyName}</h1>
          <h1 className='text-xl text-gray-300 flex items-center me-3'> | <FaSuitcase className='mx-3 text-amber-900'/><span className='font-semibold'>Role :</span>{jobDetails.role}</h1>
          <h1 className='text-xl text-gray-300 flex items-center'> |< FaLocationDot className='mx-3  text-red-700'/><span className='font-semibold'>Location :</span>{jobDetails.location}</h1>
        </div>
        <hr className='text-gray-500 mt-4 mx-10' />
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Job Type :</span>{jobDetails.jobType}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Applied via :</span>{jobDetails.appliedVia}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Applied date :</span>{jobDetails.appliedDate}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Salary :</span>{jobDetails.salary}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Workmode :</span>{jobDetails.workmode}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Tech Stack :</span>{jobDetails.techStack}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Status :</span>{jobDetails.status}</h1>
        <h1 className=' text-gray-300 mt-4'><span className='me-3 font-semibold'>Notes :</span>{jobDetails.notes}</h1>

        {/* interview progress and linear progress bar */}
        <h3 className="my-4 text-xl text-gray-300 font-semibold">Interview Progress</h3>
        
        <div className='mb-4'>
          {progress.onlineAssessment ?  <h5 className='flex items-center text-gray-300'> <TiTick className='me-2 text-2xl text-green-800' /> Online Assessment</h5>: <h5 className= 'text-gray-300 flex items-center'> <FaXmark className='me-2 text-2xl text-red-800' /> Online Assessment</h5>}
          {progress.machineTest ? <h5 className='text-gray-300 flex items-center'> <TiTick className='me-2 text-2xl text-green-800' /> Machine test</h5>:<h5 className='text-gray-300 flex items-center'> <FaXmark className='me-2 text-2xl text-red-800' /> Machine test</h5>}
          {progress.technicalRound ? <h5 className='text-gray-300 flex items-center'><TiTick className='me-2 text-2xl text-green-800' /> Technical Round</h5>:<h5 className='text-gray-300 flex items-center'> <FaXmark className='me-2 text-2xl text-red-800' /> Technical Round</h5>}
          {progress.managerialRound ? <h5 className='text-gray-300 flex items-center'><TiTick className='me-2 text-2xl text-green-800' /> Managerial Round</h5>:<h5 className='text-gray-300 flex items-center'> <FaXmark className='me-2 text-2xl text-red-800' /> Managerial Round</h5>}
          {progress.hrRound ? <h5 className='text-gray-300 flex items-center'><TiTick className='me-2 text-2xl text-green-800' /> HR Round</h5>:<h5 className='text-gray-300 flex items-center'> <FaXmark className='me-2 text-2xl text-red-800' /> HR Round</h5>}
        </div>
      </div>
      

    </div>
  )
}

export default ViewJob