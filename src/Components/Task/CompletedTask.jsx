import React from 'react'

const CompletedTask = ({data}) => {
  return (
    <div className="h-[40vh] w-[40vh] bg-blue-500 p-2 rounded-xl flex flex-col  justify-around py-5 shrink-0  ">
        <div className="flex items-center justify-between    ">
          <button className="px-4 py-[2px] bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400">
            {data.category}
          </button>
          <p className="text-sm">{data.taskDate}</p>
        </div>
        <h1 className="text-3xl font-bold ">{data.taskTitle}</h1>
        <p className="font-semibold text-sm ">
          {data.taskDescription}
        </p>
        <div className='flex items-center justify-center  '>
          <button className='py-2 px-5  w-full bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400 '> completed </button>
        </div>
      </div>
  )
}

export default CompletedTask