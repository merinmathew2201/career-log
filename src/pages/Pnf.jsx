import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <div className='flex justify-center items-center flex-col'>
      <img width={'400px'} src="https://cdn.dribbble.com/userupload/24450589/file/original-7a69eb5b87401ce59325c3291535aebc.gif" alt="404" />
      <p className="text-2xl font-semibold">Oops! The page you’re looking for doesn’t exist.</p>
      <p className='text-xl my-3'>It may have been moved, deleted, or the link might be incorrect.</p>
      <Link to={'/'} className='px-3 py-2 bg-black text-white rounded mb-5'>GO BACK HOME</Link>

    </div>
  )
}

export default Pnf