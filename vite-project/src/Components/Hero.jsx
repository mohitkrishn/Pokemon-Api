import { useState } from "react"
import PokeCards from "./PokeCards"
import { useEffect } from "react"
const Hero = ({ query }) => {

    const [pokemon, setPokemon] = useState([])

    const fetchPokemon = async () => {
      try {
        const url = `https://pokeapi.co/api/v2/pokemon?limit=50`
        const response = await fetch(url)
        const data = await response.json()
    
        const pokemonData = data.results
    
        const detailedPokemonData = pokemonData.map(async (pokemon) => {
            const response = await fetch(pokemon.url)
            const newdata = await response.json()
            return newdata
        })
        console.log(detailedPokemonData)
        
        // Wait for all the promises to resolve
        const pokemonDetails = await Promise.all(detailedPokemonData)
    
        setPokemon(pokemonDetails)
      } 
  
      catch (error) {
        console.log(error)
      }
    }
  
    useEffect(() => {
      fetchPokemon()
    }, [])

    const pokeData = pokemon.filter((pokemon) => pokemon.name.toLowerCase().includes(query.toLowerCase())).map((pokemon) => {
      return (
        <PokeCards key={pokemon.id} pokemon={pokemon} />
      )
    })

  return (
    <>
        <div className="w-full py-20 pl-4 pr-4 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-8 gap-4">
            { pokeData }
        </div>
    </>
  )
}

export default Hero