import React from 'react'
import Header from '../others/Header'
import EmployeeStats from './EmployeeStats'
import EmployeeTasklist from './EmployeeTasklist'

const EmployeeDashbord = ({data}) => {
  
  return (
    <div className='h-screen w-screen bg-[#1C1C1C]'>
          <Header data = {data} />
          <EmployeeStats data = {data} />
          <EmployeeTasklist data = {data} />
    </div>
  )
}

export default EmployeeDashbord