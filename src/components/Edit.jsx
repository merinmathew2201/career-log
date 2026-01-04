import React from 'react'
import { RiFileEditFill } from "react-icons/ri";
import { ToastContainer, toast } from 'react-toastify';

function Edit({jobDetails,setJobDetails}) {
  const progress = jobDetails.interviewProgress || {
  onlineAssessment: false,
  machineTest: false,
  technicalRound: false,
  managerialRound: false,
  hrRound: false,
  };

  const handleUpdateJob = async ()=>{
    const {id,companyName,role,location,jobType,appliedVia,appliedDate,techStack } = jobDetails
    if(!companyName || !role || !location|| !jobType || !appliedVia || !appliedDate ||!techStack){
      alert("Please fill the form completely")
    }else{
      console.log("api call");
      const result = await editJobAPI(id,jobDetails)
      // console.log(result);
      if(result.status==200){
        toast.success("Job Details Updated Successfully")
        handleClose()
      }
      
    }
  }
  return (
    <div >
        <button command="show-modal" commandfor="dialog" ><RiFileEditFill className='text-yellow-400 cursor-pointer'/></button>
        <el-dialog>
          <dialog id="dialog" aria-labelledby="dialog-title" class="fixed inset-0 size-auto max-h-none max-w-none overflow-y-auto bg-transparent backdrop:bg-transparent">
            <el-dialog-backdrop class="fixed inset-0 bg-gray-950/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></el-dialog-backdrop>

            <div tabindex="0" class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
              <el-dialog-panel class="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95">
                <div class="bg-linear-to-r  from-stone-800  to-black text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div class="sm:flex sm:items-start">
                    <div class="mt-3  sm:mt-0 sm:ml-4 sm:text-left">
                      <h3 id="dialog-title" class="text-base font-semibold">Add Application Details</h3>
                      <div class=" my-5">
                        <h3 className='text-start my-3 text-gray-300'> <span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 1: </span>Basic Job Details</h3>
                        
                        <input type="text" value={jobDetails.companyName} onChange={e => setJobDetails({ ...jobDetails, companyName: e.target.value })}  placeholder='Company Name' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.role} onChange={e => setJobDetails({ ...jobDetails, role: e.target.value })} placeholder='Role / Position' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.location} onChange={e => setJobDetails({ ...jobDetails, location: e.target.value })}  placeholder='Location' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.jobType} onChange={e => setJobDetails({ ...jobDetails, jobType: e.target.value })}  placeholder='Job Type' className='w-100 bg-stone-900 p-2 mb-3 rounded' />

                        <h3 className='text-start my-3 text-gray-300'><span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 2: </span>Application Info</h3>
                        <input type="text" value={jobDetails.appliedVia} onChange={e => setJobDetails({ ...jobDetails, appliedVia: e.target.value })} placeholder='Applied Source' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.appliedDate} onChange={e => setJobDetails({ ...jobDetails, appliedDate: e.target.value })} placeholder='Applied Date' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.salary} onChange={e => setJobDetails({ ...jobDetails, salary: e.target.value })}  placeholder='Salary' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.workmode} onChange={e => setJobDetails({ ...jobDetails, workmode: e.target.value })} placeholder='Workmode' className='w-100 bg-stone-900 p-2 mb-3 rounded' />
                        <input type="text" value={jobDetails.techStack} onChange={e => setJobDetails({ ...jobDetails, techStack: e.target.value })} placeholder='Tech Stack Required' className='w-100 bg-stone-900 p-2 mb-3 rounded' />

                        <h3 className='text-start my-3 text-gray-300'><span className='font-bold bg-linear-to-r from-red-900 to-blue-950 bg-clip-text text-transparent'>Step 3: </span>Application Status & Notes</h3>
                        <label htmlFor="" className='text-gray-300'>Status :</label>
                        <select className='bg-stone-800 rounded ms-3 p-1 text-gray-300' value={jobDetails.status} onChange={e => setJobDetails({ ...jobDetails, status: e.target.value })} id="">
                          <option selected hidden value="">----Select----</option>
                          <option value="">Applied</option>
                          <option value="">Interview scheduled</option>
                          <option value="">Interview done</option>
                          <option value="">Selected</option>
                          <option value="">Rejected</option>
                        </select>
                        <label htmlFor="" className='text-gray-300 block mt-5 mb-2'>Interview Progress :</label>
                        
                        <div className='flex flex-col '>
                          <div className='flex'>
                            <input type="checkbox" checked={progress.onlineAssessment} onChange={(e) =>setJobDetails({...jobDetails,interviewProgress: {...progress,onlineAssessment: e.target.checked}})} className=' me-3 ' id='c1' />
                            <label htmlFor="c1 " className='text-gray-400'>Online Assessment</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={progress.machineTest} onChange={(e) =>setJobDetails({...jobDetails,interviewProgress: {...progress,machineTest: e.target.checked}})} className=' me-3 ' id='c2' />
                            <label htmlFor="c2 " className='text-gray-400'>Machine Test</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={progress.technicalRound} onChange={(e) =>setJobDetails({...jobDetails,interviewProgress: {...progress,technicalRound: e.target.checked}})} className=' me-3 ' id='c3' />
                            <label htmlFor="c3 " className='text-gray-400'>Technical Round</label>
                          </div>
                          <div className='flex'>
                            <input type="checkbox" checked={progress.managerialRound} onChange={(e) =>setJobDetails({...jobDetails,interviewProgress: {...progress,managerialRound: e.target.checked}})} className=' me-3 ' id='c4' />
                            <label htmlFor="c4 " className='text-gray-400'>Managerial Round</label>
                          </div>
                          <div className='flex mb-5'>
                            <input type="checkbox" checked={progress.hrRound} onChange={(e) =>setJobDetails({...jobDetails,interviewProgress: {...progress,hrRound: e.target.checked}})} className=' me-3 ' id='c5' />
                            <label htmlFor="c5 " className='text-gray-400'>HR Round</label>
                          </div>
                        </div>
                        <label htmlFor="notes"  className='text-gray-300 '>Points to note :</label>
                        <textarea value={jobDetails.notes} onChange={e => setJobDetails({ ...jobDetails, notes: e.target.value })} rows={6} className='bg-stone-800 w-100 mt-3 p-2' id="notes"></textarea>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="bg-linear-to-r  from-stone-800  to-black text-white  pb-3 sm:flex sm:flex-row-reverse sm:px-6">
                  <button onClick={handleUpdateJob} type="button" command="close" commandfor="dialog" class="inline-flex w-full justify-center rounded-md bg-linear-to-r from-red-900 to-blue-950 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto">Update</button>
                  <button type="button" command="close" commandfor="dialog" class="mt-3 inline-flex w-full justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-semibold text-gray-200 shadow-xs hover:bg-gray-800 sm:mt-0 sm:w-auto">Close</button>
                </div>
              </el-dialog-panel>
            </div>
          </dialog>
        </el-dialog>
      <ToastContainer position='top-center' autoClose={3000} theme='colored'/>
    </div>
  )
}

export default Edit