function Footer() {
    return (
        <footer className="bg-stone-950 text-zinc-400 py-6 mt-10">
            <div className="container mx-auto px-4 flex flex-col md:flex-col justify-between items-center gap-4">
               
                <h2 className="text-xl font-semibold text-zinc-200">My Blog</h2>

            
                <div className="flex gap-6">
                    <a href="#" className="hover:text-white transition">Home</a>
                    <a href="#" className="hover:text-white transition">About</a>
                    <a href="#" className="hover:text-white transition">Contact</a>
                </div>

            
                <p className="text-sm text-zinc-500">
                    © {new Date().getFullYear()} My Blog. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
