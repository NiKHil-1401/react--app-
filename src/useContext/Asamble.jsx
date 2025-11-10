import React from 'react'
import { UseContext } from './useContext'
import LoginPage from './LoginPage'
import Profile from './profile'

const Assemble = () => {
  return (
    <UseContext>
      <div className='min-h-full bg-gray-100 py-8'>
        <div className='w-full max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-8'>
          <h1 className='text-center text-3xl font-bold mb-8'>useContext Example</h1>
          <div className='space-y-8'>
            <LoginPage />
            <Profile />
          </div>
        </div>
      </div>
    </UseContext>
  );
};

export default Assemble