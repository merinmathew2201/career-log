import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEye } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";
import { removeJobListAPI, viewJobListAPI } from '../service/allAPI';
import { ToastContainer, toast } from 'react-toastify';

function JobList() {

  const [activeStatus, setActiveStatus] = useState('All');
  const statuses = ['All', 'Applied', 'Interview Scheduled', 'Interview Done', 'Selected', 'Rejected']

  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('Newest'); 


  const [allJobs, setAllJobs] = useState([])
  // console.log(allJobs);

  // useEffect: fetch all job data from JSON server when the component loads
  useEffect(() => {
    getJobList()
  }, [])

  // getJobList: makes API call using viewJobListAPI and stores data in allJobs state
  const getJobList = async () => {

    try {
      const result = await viewJobListAPI()
      // console.log(result);
      if (result.status == 200) {
        setAllJobs(result.data)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // filter by status when clicked on the buttons, If "All" is selected, show all jobs; otherwise, filter by selected status
  const filteredJobs = allJobs.filter(job => {
    const matchesStatus =
      activeStatus === "All" ||
      job.status.toLowerCase() === activeStatus.toLowerCase();

    const matchesSearch =
      job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.role.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesSearch;
  });


  const sortedJobs = [...filteredJobs].sort((a, b) => {
    const dateA = new Date(a.appliedDate);
    const dateB = new Date(b.appliedDate);
    return sortOrder == 'Newest' ? dateB - dateA : dateA - dateB;
  });


  const handleDeleteJob = async (id) => {
    try {
      await removeJobListAPI(id)
      getJobList()
      toast.error("Job Application deleted")
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='bg-linear-to-r  from-stone-800  to-black text-white'>
      {/* header */}
      <div className=' p-3 '>
        <Link to={'/'} className="font-semi-bold ">MY CAREER LOG</Link>
      </div>
      <h1 className="text-center text-4xl font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent">YOUR APPLICATIONS</h1>
      <p className="mt-5 text-xl font-semibold text-center text-gray-300">View, filter, and manage all your job applications</p>
      <div className='text-center'><input type="text" className=' border border-gray-600 rounded p-2 w-100 placeholder:text-sm my-5' placeholder="Search by company or role... " value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>
      <div className='md:grid grid-cols-5 '>
        <div className="col-span-1 py-4  bg-black/25 rounded-2xl px-10 mt-10">
          <div className='flex flex-col '>
            <h1 className=' my-3'>Filter By Status :</h1>
            {statuses.map(status => (
              <button key={status} className={`p-2 text-sm  mt-3 ${activeStatus === status ? 'bg-linear-to-r from-red-900 to-blue-950 rounded' : 'rounded hover:bg-linear-to-r from-red-900 to-blue-950'}`} onClick={() => setActiveStatus(status)}>{status}</button>
            ))}
          </div>
          <h1 className=' my-3'>Filter By date :</h1>
          <select  value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className='w-full p-2 bg-stone-800 rounded'>
            <option value="Newest">Newest First</option>
            <option value="Oldest">Oldest First</option>
          </select>
        </div>
        <div className="col-span-4 ps-6 pb-5 ">
          <div className='flex flex-wrap mt-10 gap-5'>
            {
              sortedJobs?.length > 0 ?
            sortedJobs?.map(job => (
              <div key={job?.id} style={{width:"280px"}} className="rounded-2xl shadow bg-stone-800 py-3 px-4">
              <div className='flex justify-center items-center my-5'>
                <Link to={`/jobs/${job.id}`}><FaEye  className='text-xl me-8 text-blue-700'/></Link>
                <FaTrash className='text-red-600' onClick={() => handleDeleteJob(job?.id)} />
              </div>
              <h4 className='text-xl  font-bold mb-3 text-center'>{job?.companyName}</h4>
                  <p className=''>{job?.role}</p>
                  <p className=''>{job?.location}</p>
                  <p className=''>Applied date: {job?.appliedDate}</p>
                  <div className='text-center'>
                    <button className={`p-2 mt-3 rounded ${job.status === "Selected"
                        ? "bg-green-800"
                        : job.status === "Rejected"
                          ? "bg-red-800"
                          : "bg-blue-900 "
                      }`}>{job.status}</button>
                  </div>
            </div>
            ))
            : 
            <div className='my-4'>
              <img width={'200px'} src="https://i.pinimg.com/736x/e5/55/87/e55587d66eb7b637fc19ff959a6b04ab.jpg" alt="nothing here" />
              <h1 className='py-3 '>No Jobs Found!!!!</h1>
            </div>
            }
            
          </div>
            
        </div>
      </div>
      <ToastContainer position='top-center' autoClose={3000} theme='colored'/>
    </div>
  )
}

export default JobList