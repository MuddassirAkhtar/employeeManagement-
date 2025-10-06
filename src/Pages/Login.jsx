import React from 'react'
import { useState } from 'react'

const login = ({handleLogin}) => {
          const [email, setemail] = useState("")
          const [password, setpassword] = useState("")
          
          
  return (
    <div className='h-screen w-full flex items-center justify-center bg-[#111111] text-white '>
          <div className='  h-[50vh] w-[30vw] border p-5 border-[#408D68] '>
                    <form onSubmit={(e)=>{e.preventDefault();  setemail("") ; setpassword(""); handleLogin(email,password);}}   className=' h-full w-full flex flex-col  gap-5 justify-center  items-center  '>
                              <input  value={email} onChange={(e)=>{setemail(e.target.value)}} className='p-2  w-[80%] outline-none border  rounded-full border-[#408D68]' type="email" placeholder='Email' />
                              <input value={password} onChange={(e)=>{setpassword(e.target.value)}} className='p-2  w-[80%] outline-none border  rounded-full border-[#408D68]' type="password" placeholder='Password' />
                              <button className='p-2  w-[40%] outline-none   rounded-full bg-[#408D68] cursor-pointer'> Login</button>
                    </form>

          </div>
    </div>
  )
}

export default login