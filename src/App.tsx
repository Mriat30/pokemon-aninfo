import { PokemonClient } from 'pokenode-ts'
import { useEffect, useState } from 'react'

function App() {
    const api = new PokemonClient()

    const [pokemon, setPokemon] = useState<string>()

    useEffect(() => {
        api.getPokemonByName('luxray')
            .then(data => {
                setPokemon(data.name)
                console.log(data.name)
            })
            .catch(error => console.error(error))
    }, [])

    return <>{pokemon}</>
}

export default App
