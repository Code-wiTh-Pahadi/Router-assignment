import React from 'react'
import { Link } from 'react-router-dom'

const Error = () => {
  return (
    <div className="flex flex-col gap-3 items-center justify-center min-h-screen">
      <h2 className="font-bold text-3xl text-red-500">Page Not Found....</h2>
      <Link to="/" className="bg-green-500 text-xl px-4 py-2 text-white rounded-lg">
        Back to Home
      </Link>
    </div>
  )
}

export default Error
