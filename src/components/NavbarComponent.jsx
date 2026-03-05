import React from 'react'
import { NavLink } from 'react-router-dom';

export default function NavbarComponent() {
  return (
    <div>
        <nav className='bg-gray-800 text-white p-4'>
            <ul className='flex space-x-25 mx-5 justify-center'>
                <NavLink className='hover:text-pink-400' to={"/"}>Home</NavLink>
                <NavLink className='hover:text-pink-400' to={"/about"}>About</NavLink>
                <NavLink className='hover:text-pink-400' to={"/contact"}>Contact</NavLink>
            </ul>
        </nav>
    </div>
  )
}
