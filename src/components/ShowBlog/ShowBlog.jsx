import React from 'react'

function ShowBlog(props) {
    const postsData = [

        {
            id: 2,
            title: "Trip to Paris",
            category: "Travel",
            description: "A complete guide to exploring Paris – the city of lights and love.",
            image: "/image/travel1.jpg",
            date: "2025-02-10",
        },
        {
            id: 3,
            title: "Best Pasta Recipe",
            category: "Food",
            description: "A quick and easy recipe for making delicious homemade pasta.",
            image: "/image/pasta (1).jpg",
            date: "2025-03-15",
        },
        {
            id: 4,
            title: "Tailwind CSS Guide",
            category: "Tech",
            description: "Step-by-step guide to mastering Tailwind CSS and building responsive UIs.",
            image: "/image/tilwaind.jpg",
            date: "2025-04-20",
        },
        {
            id: 5,
            title: "Adventure in the Mountains",
            category: "Travel",
            description: "Discover breathtaking mountain trails and hiking tips for beginners.",
            image: "/image/r (2).jpg",
            date: "2025-05-25",
        },
        {
            id: 1,
            title: "React Basics",
            category: "Tech",
            description: "Learn the fundamentals of React including components, state, and props.",
            image: "/image/r (1).jpg",
            date: "2025-01-05",
        },
        {
            id: 6,
            title: "Top Restaurants 2025",
            category: "Food",
            description: "Check out the top-rated restaurants to visit in 2025 across the globe.",
            image: "/image/pasta (2).jpg",
            date: "2025-06-30",
        },
    ];


    const filtretion = props.state === "All" ? postsData : postsData.filter((post) => post.category === props.state)



    return (
        <section className=' flex justify-center'>
            <div className='text-zinc-200 pt-10 flex flex-col md:flex-row   justify-center md:flex-wrap  gap-4 '>
                {filtretion.map((post) =>
                    <div className='post-card  w-96 bg-stone-950 rounded-md' key={post.id} >
                        <img src={post.image} alt="" className='w-full h-80 rounded-md' />
                        <div className='p-4'>
                            <h2 className='text-3xl font-semibold italic'>{post.title}</h2>
                            <h3 className='text-2xl '>{post.category}</h3>
                            <p className='text-zinc-600'>{post.description}</p>
                            <p>{post.date}</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default ShowBlog
