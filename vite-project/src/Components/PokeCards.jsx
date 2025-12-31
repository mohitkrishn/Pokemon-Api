const PokeCards = ({ pokemon }) => {
  return (
    <>
      <div className="w-36 h-40 md:w-40 md:h-48 shadow-md rounded-md bg-white border border-zinc-400 cursor-pointer">
        <div className="carousel rounded-md w-full h-full">
          <div className="carousel-item w-full h-full rounded-md">
            <img
              src={pokemon.sprites.other.dream_world.front_default}
              className="w-full h-full object-center object-contain hover:scale-150 transition-all duration-300"
              alt="Tailwind CSS Carousel component" />
          </div>
          <div className="carousel-item w-full bg-purple-100 flex flex-col justify-center gap-6 px-3">
              <h1 className="font-montserrat font-semibold text-[#111] capitalize text-sm ">Name: <span className="font-montserrat text-[#111]">{pokemon.name}</span></h1>
              <h1 className="font-montserrat font-semibold text-[#111] capitalize text-sm ">Type: <span className="font-montserrat text-[#111]">{pokemon.types[0].type.name}</span></h1>
              <h1 className="font-montserrat font-semibold text-[#111] capitalize text-sm ">Height: <span className="font-montserrat text-[#111]">{pokemon.height}</span></h1>
              <h1 className="font-montserrat font-semibold text-[#111] capitalize text-sm ">Weight: <span className="font-montserrat text-[#111]">{pokemon.weight}</span></h1>
          </div>
        </div>
      </div>
    </>
  )
}

export default PokeCards