import React from 'react'

export default function ProductInfo({info, idx}) {
  return (
    <div className='flex gap-6'>
        <div className=' bg-Orange-400 rounded-full h-10 flex items-center px-6 text-white'>0{idx + 1}</div>
        <div className='mb-5'>
        <h3 className='text-Blue-950 font-bold mt-2 mb-4'>{info.title}</h3>
        <p className='text-gray-400 max-w-100 mb-4'>{info.description}</p>
        </div>
    </div>
  )
}
