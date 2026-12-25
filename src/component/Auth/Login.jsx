import React from 'react'
import { useState } from 'react'

const Login = () => {
    const [email,SetEmail]=useState('')
    const [password,SetPassword]=useState('')
    const submit=(e)=>{
        e.preventDefault()
        console.log("email is :",email);
        console.log("password is :",password);
        SetEmail('')
        SetPassword('')
    }
  return ( 
    <div className=' flex items-center justify-center min-h-screen w-full px-4'>
      <div className='border-2 border-emerald-600 p-6 sm:p-10 md:p-20 w-full max-w-md rounded-xl'>
      <form className='flex flex-col justify-center items-center' onSubmit={(e)=>{submit(e)}}>
        <input required value={email} onChange={(e)=>{SetEmail(e.target.value)}} type="email" className='text-black outline-none bg-transparent border-2 border-emerald-600 rounded-full px-5 py-4 text-xl placeholder:text-gray-400' placeholder='enter you email id'/>
        <input required value={password} type="password" onChange={(e)=>{SetPassword(e.target.value)}} className='text-black  mt-3 outline-none bg-transparent border-2 border-emerald-600 rounded-full px-5 py-4 text-xl placeholder:text-gray-400 ' placeholder='enter password' />
        <button className='text-white mt-5 border-none outline-none  border-2 bg-emerald-600 rounded-full px-5 py-4 text-xl placeholder:text-white'>Log in</button>
      </form>
      </div>
    </div>
  )
}

export default Login
