import React from 'react'

const EmployeeStats = ({data}) => {
  return (
    <div className='w-screen h-[30vh]  flex items-center  p-5 gap-4'>
          <div className=' bg-[#E97A74] p-5 w-1/3 rounded-xl'><h1 className='text-[4vw] font-semibold'>{data.taskCounts.newTask}</h1> <span className='text-4xl font-semibold'>NewTask</span></div>
           <div className='bg-[#6FA5F4] p-5 w-1/3 rounded-xl'><h1 className='text-[4vw] font-semibold'>{data.taskCounts.completed}</h1> <span className='text-4xl font-semibold'>Completed Task</span></div>
          <div className=' bg-[#76D985] p-5 w-1/3 rounded-xl'><h1 className='text-[4vw] font-semibold'>{data.taskCounts.active}</h1> <span className='text-4xl font-semibold'>Active Task</span></div>
          <div className=' bg-[#F6CC3D] p-5 w-1/3 rounded-xl'><h1 className='text-[4vw] font-semibold'>{data.taskCounts.failed}</h1> <span className='text-4xl font-semibold'>Failed Task</span></div>

    </div>
  )
}

export default EmployeeStats