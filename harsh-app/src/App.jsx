import React from 'react'

const App = () => {
  return (
    <div>
      <h1 className='font-semibold text-3xl '>Harsh</h1>
      <div className='flex justify-center' id="parent">
        <div className='bg-red-500 h-50 w-60' id="child"></div>
        <div className='bg-emerald-500 h-60 w-50' id="child"></div>
        <div className='bg-blue-600 h-50 w-60' id="child"></div>
      </div>
    </div>
  )
}

export default App
