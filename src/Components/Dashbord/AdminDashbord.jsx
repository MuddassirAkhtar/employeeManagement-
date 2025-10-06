import React from 'react'
import Header from '../others/Header'
import CreateTask from '../Task/CreateTask'
import TaskList from '../Task/TaskList'
const AdminDashbord = () => {
  return (
    <div className='px-5 '>
          <Header />
         < CreateTask />
         <TaskList />
    </div>
  )
}

export default AdminDashbord