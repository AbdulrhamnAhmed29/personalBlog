import React from 'react'
import './header.css'
function Header() {
    return (
        <header className='text-white md:pt-30 flex md:flex-row md:justify-center md:gap-24  items-center md:h-screen    bg-gradient-to-r from-black via-zinc-950'>
            <div className='container mx-auto text-white md:pt-30 flex md:flex-row md:justify-center md:gap-24  flex-col items-center md:h-screen pt-10 gap-10'>
                <div className='md:w-1/2 w-full ps-10'>
                    <h2 className='text-5xl font-bold italic text-zinc-200 mb-7'>    My Blog Unleash your creativity</h2>
                    <p className='text-slate-500 mb-7 md:w-3/4 w-full'>Johannes is a theme carefully designed and developed to get the most out of the new WordPress editor. Unleash the power of blocks - an awesome new way of creating rich content in WordPress!</p>
                    <button className='bg-zinc-800 p-4 w-56 rounded-lg '>Find out More</button>
                </div>
                <div className='img-hero w-80 md:w-96 pb-10 '>
                    <img src="/image/art-art-materials-artist-914922-540x540.jpg " alt="" />
                </div>
            </div>
        </header>
    )
}

export default Header
