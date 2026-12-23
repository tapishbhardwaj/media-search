import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <div className=' flex justify-between items-center text-2xl text-center bg-blue-600 p-4 font-semibold'>Media Search
          <div className='flex gap-10'>
          <Link className="bg-blue-500 active:scale-95 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" to="/">Search</Link>
          <Link className="bg-blue-500 active:scale-95 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" to="/collections">Collections</Link>
        </div>
        </div>
    </div>
  )
}

export default Navbar
