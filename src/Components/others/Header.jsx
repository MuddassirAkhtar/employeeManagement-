import React from 'react'


const Header = ({data}) => {
  
 

  const logoutUser = ()=>{
    console.log("user loggedo out")
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  }
  return (
    <div className='h-[20vh] w-full  flex items-start justify-between p-2 '>
          <div>
                    <h1 className='text-[2vw] font-semibold leading-none '>Hello</h1> <br/> <span className=' leading-none text-[4vw] font-semibold'>{data?.firstName ?data.firstName : "Admin" }👋</span>
          </div>
<button onClick={logoutUser} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-400">
  Log Out
</button>
    </div>
  )
}

export default Header