import React from 'react'

export default function AboutUsComponent({ message = "About Us" }) {
  return (
    <div>
      <h1 className='text-2xl text-center font-bold'>Hello This is {message} </h1>
    </div>
  )
}
