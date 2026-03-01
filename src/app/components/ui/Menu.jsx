import Link from 'next/link'
import React from 'react'

export default function Menu({links, isMenuOpen, setIsMenuOpen}) {
    
  return (
    <div className={`${isMenuOpen ? "opacity-100" : 'opacity-0 -z-10'} absolute bg-gradient-to-t from-Gray-950/70 to-transparent top-35 w-full h-full transition-opacity duration-400`}>
        <div className='px-4'>
        <div className='bg-white max-w-3xl mx-auto py-10 rounded-md '>
            <ul className='flex flex-col items-center gap-8'>
            {links.map((link, id) => (
                <li key={id}>
                    <Link href={link.path} className='text-Blue-950 font-bold' onClick={() => setIsMenuOpen(false)}>
                    {link.name}
                    </Link>
                </li>
            ))}

            </ul>
        </div>

        </div>
    </div>
  )
}
