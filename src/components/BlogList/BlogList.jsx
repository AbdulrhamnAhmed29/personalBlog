import React, { useState } from 'react'
import ShowBlog from '../ShowBlog/ShowBlog';


function BlogList() {
    const categories = ["All", "Tech", "Travel", "Food"];
    const [state, setstate] = useState("All")
    return (
        <div className='  bg-gradient-to-r from-black via-zinc-950 pt-10 pb-10'>
            {/* title  */}
            <div className="name-section p-3 text-center text-4xl font-bold text-white  ">
                <h2 className='text-zinc-200'>Featured Blogs</h2>
            </div>

            {/* category button  */}
            <div className='flex flex-row justify-center items-center gap-3  pt-10  flex-wrap '>
                {categories.map((cat) =>
                    <div >
                        <button key={cat} className='text-zinc-200 p-2 w-44 rounded-lg bg-stone-800   font-semibold tracking-wider  ' onClick={() => setstate(cat)}>{cat}</button>
                    </div>

                )}


            </div>
           

            {/* blog list  */}
            <div className=''>
                <ShowBlog state={state}   />
            </div>

        </div>
    )
}

export default BlogList
