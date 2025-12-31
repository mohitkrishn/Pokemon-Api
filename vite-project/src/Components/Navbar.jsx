const Navbar = ( {setQuery} ) => {
  return (
    <>
        <div className="w-full h-16 fixed top-0 left-0 z-50">
            <nav className="w-full h-full p-4 bg-white shadow-md flex items-center justify-start">
                <input type="text" placeholder="search pokemon" className="bg-transparent w-[70%] border-[1px] border-zinc-700 px-4 py-2 rounded-lg focus:outline-none font-montserrat" onChange={(e) => setQuery(e.target.value)} />
            </nav>
        </div>
    </>
  )
}

export default Navbar