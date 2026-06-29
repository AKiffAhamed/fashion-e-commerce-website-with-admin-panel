import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        
        <div>
            <img src={assets.logo} alt="" className='mb-5 w-32'/>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Deleniti ratione totam aperiam eligendi iste aliquam. Expedita, consequuntur id repudiandae provident ab quos impedit, odio nostrum laborum sint sunt quibusdam. Sit.</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>Home</li>
                <li>Brands</li>
                <li>About us</li>
                <li>Privacy Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+94 74 185 2146</li>
                <li>contact@shariffclothing.com</li>
            </ul>
        </div>

      </div>

        <div>
            <hr />
            <p className='py-5 text-sm text-center'> CopyRight 2026@ shariffclothing.com - All Right Reserved.</p>
        </div>
    </div>
  )
}

export default Footer
