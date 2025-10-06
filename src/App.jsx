import React from 'react'
import Login from './Pages/Login'
import EmployeeDashbord from './Components/Dashbord/EmployeeDashbord'
import AdminDashbord from './Components/Dashbord/AdminDashbord'
import { useEffect,useState } from 'react'
import { useContext } from 'react'
import {Authcontext} from './Components/Auth/AuthProvidert'


const App = () => {


  
  
  const [user, setuser] = useState(null) 
  const [logedInUserData, setlogedInUserData] = useState(null)
  const [userData , setuserData] = useContext(Authcontext)
  
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')

     
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setuser(userData.role)
      setlogedInUserData(userData.data)
    }



    
  }, [])


  const handleLogin = (email,password) =>{
    if(email == 'admin@admin.com'&& password == '123'){
      setuser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if(userData ){
      const employee = userData.find((e)=>email == e.email && password == e.password)
      
      if(employee){
       setuser('employee')
       setlogedInUserData(employee)
       localStorage.setItem('loggedInUser', JSON.stringify({role: 'employee',data: employee}))
      }
     

    }else{
      alert('INVALID CREADENTIALS')
    }

  }
   
  return (
    <div className='min-h-screen w-full bg-[#111111] text-white '>

      {!user? <Login handleLogin={handleLogin} /> : ""}
      {user == 'admin' ? <AdminDashbord changeUser={setuser} /> : (user == 'employee' ? <EmployeeDashbord changeUser={setuser} data={logedInUserData} /> : null) }

      {/* <EmployeeDashbord   /> */}
      {/* < AdminDashbord /> */}
    </div>
  )
}

export default App