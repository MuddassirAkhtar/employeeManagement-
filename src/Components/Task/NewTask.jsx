import React from 'react'

const NewTask = ({data}) => {
  return (
    <div className="h-[40vh] w-[40vh] bg-red-400 p-2 rounded-xl flex flex-col justify-around py-5 shrink-0  ">
        <div className="flex items-center justify-between    ">
          <button className="px-4 py-[2px] bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400">
           {data.category}
          </button>
          <p className="text-sm">{data.taskDate}</p>
        </div>
        <h1 className="text-3xl font-bold mt-5">{data.taskTitle}</h1>
        <p className="font-semibold text-sm ">
          {data.taskDescription}
        </p>
        <div className='flex items-center justify-between  '>
          <button className='p-2  bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400 '>Markas completed </button>
          <button className='p-2  bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400'>Markas Failed</button>
        </div>
      </div>
  )
}

export default NewTask