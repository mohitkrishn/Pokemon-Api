import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import { useState } from "react"
const App = () => {

  const [query, setQuery] = useState('')
  
  return (
    <>
      <Navbar setQuery={setQuery} />
      <Hero query={query} />
    </>
  )
}

export default App