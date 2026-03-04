import React from 'react'

export  function Nav() {
  return (
    <>
    <div className='text-white flex justify-between mt-4'>
        <h3 className='text-yellow-400 text-4xl '>Flow</h3>
        <ul className='flex justify-between w-140'>
            <li className='p-2 cursor-pointer'>Solutions</li>
            <li className='p-2 cursor-pointer'>Product</li>
            <li className='p-2 cursor-pointer'>About us</li>
            <li className='border-2 border-yellow-400 p-2 rounded-xl cursor-pointer'><button>Log in</button></li>
            <li className=' bg-yellow-500 p-2 rounded-xl cursor-pointer'><button>Get a demo</button></li>
        </ul>

    </div>
    </>
  )
}
