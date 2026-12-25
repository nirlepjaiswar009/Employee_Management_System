import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
const EmployeeDashboard = () => {
  return (
    <div className='p-6 sm:p-10 md:p-20 bg-[#1C1C1C] h-screen'>
      <Header/>
      <TaskListNumber/>
    </div>
  )
}

export default EmployeeDashboard
