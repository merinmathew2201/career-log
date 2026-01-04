import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { addJobAPI } from '../service/allAPI';
import { ToastContainer, toast } from 'react-toastify';

function AddJob() {
  const navigate = useNavigate();

  const [jobDetails, setJobDetails] = useState({
    companyName: "",
    role: "",
    location: "",
    jobType: "",
    appliedVia: "",
    appliedDate: "",
    salary: "",
    workmode: "",
    techStack: "",
    interviewProgress: {
      onlineAssessment: false,
      machineTest: false,
      technicalRound: false,
      managerialRound: false,
      hrRound: false
    },
    status: "",
    notes: "",
  })

  const handleAddJob = async () => {
    // destructuring first 4 data in the form
    const { companyName, role, location, jobType, appliedVia, appliedDate, techStack } = jobDetails
    if (!companyName || !role || !location || !jobType || !appliedVia || !appliedDate || !techStack) {
      alert("Please fill the form completely")

    } else {
      console.log("api call");
      try {
        const result = await addJobAPI(jobDetails)
        // console.log(result);
        if (result.status == 201) {
          toast.success("Job Details Added Successfully")
          navigate('/jobs')
        }

      } catch (err) {
        console.log(err);
      }
    }
  }
  
  return (
    <div>
      <button command="show-modal" commandfor="dialog" className="  rounded-md bg-blue-950 hover:bg-sky-950 px-2 py-3  text-white">+ Add Application</button>
        <el-dialog>
          <dialog id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
            <el-dialog-backdrop className="fixed inset-0 bg-gray-950/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

            <div tabIndex="0" className="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
              <el-dialog-panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
                <div className="bg-linear-to-r  from-stone-800  to-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="sm:flex sm:items-start">
                    <div className="mt-3  sm:mt-0 sm:ml-4 sm:text-left">
                      <h3 id="dialog-title" className="text-base font-semibold">Add Application Details</h3>
                      <div className=" my-5">
                        <h3 className='text-start my-3 text-gray-300'> <span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 1: </span>Basic Job Details</h3>
                        
                        <input type="text" value={jobDetails.companyName} onChange={e => setJobDetails({ ...jobDetails, companyName: e.target.value })}  placeholder='Company Name' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.role} onChange={e => setJobDetails({ ...jobDetails, role: e.target.value })} placeholder='Role / Position' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.location} onChange={e => setJobDetails({ ...jobDetails, location: e.target.value })}  placeholder='Location' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.jobType} onChange={e => setJobDetails({ ...jobDetails, jobType: e.target.value })}  placeholder='Job Type' className='w-100 bg-stone-900 p-2 mb-3 rounded' />

                        <h3 className='text-start my-3 text-gray-300'><span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 2: </span>Application Info</h3>
                        <input type="text" value={jobDetails.appliedVia} onChange={e => setJobDetails({ ...jobDetails, appliedVia: e.target.value })} placeholder='Applied Source' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="date" value={jobDetails.appliedDate} onChange={e => setJobDetails({ ...jobDetails, appliedDate: e.target.value })} placeholder='Applied Date' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.salary} onChange={e => setJobDetails({ ...jobDetails, salary: e.target.value })}  placeholder='Salary' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.workmode} onChange={e => setJobDetails({ ...jobDetails, workmode: e.target.value })} placeholder='Workmode' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.techStack} onChange={e => setJobDetails({ ...jobDetails, techStack: e.target.value })} placeholder='Tech Stack Required' className='w-100 bg-stone-900 p-2 mb-3 rounded' />

                        <h3 className='text-start my-3 text-gray-300'><span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 3: </span>Application Status & Notes</h3>
                        <label htmlFor="" className='text-gray-300'>Status :</label>
                        <select className='bg-stone-800 rounded ms-3 p-1 text-gray-300' value={jobDetails.status} onChange={e => setJobDetails({ ...jobDetails, status: e.target.value })} id="">
                          <option   >----Select----</option>
                          <option value="Applied">Applied</option>
                          <option value="Interview scheduled">Interview scheduled</option>
                          <option value="Interview done">Interview done</option>
                          <option value="Selected">Selected</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                        <label htmlFor="" className='text-gray-300 block mt-5 mb-2'>Interview Progress :</label>
                        
                        <div className='flex flex-col '>
                          <div className='flex'>
                            <input type="checkbox" checked={jobDetails.interviewProgress.onlineAssessment} onChange={(e) => setJobDetails({ ...jobDetails, interviewProgress: { ...jobDetails.interviewProgress, onlineAssessment: e.target.checked } })} className=' me-3 ' id='c1' />
                            <label htmlFor="c1 " className='text-gray-400'>Online Assessment</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={jobDetails.interviewProgress.machineTest} onChange={(e) => setJobDetails({ ...jobDetails, interviewProgress: { ...jobDetails.interviewProgress, machineTest: e.target.checked } })} className=' me-3 ' id='c2' />
                            <label htmlFor="c2 " className='text-gray-400'>Machine Test</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={jobDetails.interviewProgress.technicalRound} onChange={(e) => setJobDetails({ ...jobDetails, interviewProgress: { ...jobDetails.interviewProgress, technicalRound: e.target.checked } })} className=' me-3 ' id='c3' />
                            <label htmlFor="c3 " className='text-gray-400'>Technical Round</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={jobDetails.interviewProgress.managerialRound} onChange={(e) => setJobDetails({ ...jobDetails, interviewProgress: { ...jobDetails.interviewProgress, managerialRound: e.target.checked } })} className=' me-3 ' id='c4' />
                            <label htmlFor="c4 " className='text-gray-400'>Managerial Round</label>
                          </div>
                          <div className='flex mb-5'>
                            <input type="checkbox" checked={jobDetails.interviewProgress.hrRound} onChange={(e) => setJobDetails({ ...jobDetails, interviewProgress: { ...jobDetails.interviewProgress, hrRound: e.target.checked } })} className=' me-3 ' id='c5' />
                            <label htmlFor="c5 " className='text-gray-400'>HR Round</label>
                          </div>
                        </div>
                        <label htmlFor="notes"  className='text-gray-300 '>Points to note :</label>
                        <textarea value={jobDetails.notes} onChange={e => setJobDetails({ ...jobDetails, notes: e.target.value })} rows={6} className='bg-stone-800 w-100 mt-3 p-2' id="notes"></textarea>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-linear-to-r  from-stone-800  to-black text-white  pb-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button onClick={handleAddJob} type="button" command="close" commandfor="dialog" className="inline-flex w-full justify-center rounded-md bg-linear-to-r from-red-900 to-blue-950 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto">ADD</button>
                  <button type="button" command="close" commandfor="dialog" className="mt-3 inline-flex w-full justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-gray-200 shadow-xs hover:bg-gray-800 sm:mt-0 sm:w-auto">Close</button>
                </div>
              </el-dialog-panel>
            </div>
          </dialog>
        </el-dialog>
        <ToastContainer position='top-center' autoClose={3000} theme='colored'/>
    </div>
  )
}

export default AddJob