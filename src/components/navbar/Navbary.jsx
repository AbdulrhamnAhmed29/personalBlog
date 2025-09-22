import React, { useEffect, useState } from 'react'
import { FaBlog } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { CiMenuFries } from "react-icons/ci";
import './navbar.css'
import { FaHome } from "react-icons/fa";
import { MdRoundaboutRight } from "react-icons/md";






function Navbar() {
    const [open, setopen] = useState(false);

    return (
        <div className='flex flex-row gap-0 relative  '>
            <div className="text-white cursor-pointer  right-0 p-4 md:hidden " onClick={() => {
                setopen(!open);
            }}>
                <CiMenuFries size={30} />
            </div>

            <nav
                className={`fixed top-0 left-0 text-white w-0 bg-neutral-900 bg-gradient-to-r from-black via-zinc-950   to-zinc-800 p-5  h-full ${open ? "open" : "close"} ${open ? "w-64" : ""} md:text-white  md:w-full md:h-20 md:flex md:static    md:pt-0  `}
            >
                <div className='container flex flex-col gap-6 relative justify-between mx-auto pt-5   md:translate-x-0 md:flex-row md:items-center '>
                    {/* btn-close  */}
                    <button className='absolute top-0 right-0 md:hidden' onClick={() => setopen(!open)}> <IoClose size={30} /></button>


                    <div className="logo  ">
                        <h1 className='italic font-extrabold text-3xl tracking-wider '>Johannes</h1>
                    </div>


                    <ul className='flex flex-col  gap-5  rounded-md md:flex-row  '>
                        <div className='flex flex-row items-center gap-2 p-2 cursor-pointer hover:bg-zinc-800 rounded-lg md:ps-2 md:pe-2 md:h-10'>
                            <FaHome size={25} />
                            <li className='italic font-semibold tracking-wide ' ><a href="">Home</a></li>
                        </div>
                        <div className='cursor-pointer flex flex-row items-center gap-2 hover:bg-zinc-800 rounded-lg p-2 md:ps-2 md:pe-2 md:p-0 md:h-10'>
                            <MdRoundaboutRight size={25} />
                            <li i className='italic font-semibold tracking-wide' ><a href="">About Me</a></li>
                        </div>
                        <div className='cursor-pointer flex flex-row items-center gap-2 hover:bg-zinc-800 p-2 rounded-lg md:ps-2 md:pe-2 md:p-0 md:h-10'>
                            <FaBlog size={25} />
                            <li i className='italic font-semibold tracking-wide' ><a href="">Blogs</a></li>
                        </div>

                    </ul>

                </div>

            </nav>

        </div>
    )
}

export default Navbar
