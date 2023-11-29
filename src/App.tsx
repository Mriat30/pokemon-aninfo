import { Pokemon } from 'pokenode-ts'
import { useEffect, useState } from 'react'
import { api } from './lib/pokeapi'

function App() {
    const [pokemon, setPokemon] = useState<Pokemon>()

    useEffect(() => {
        api.getPokemonByName('luxray')
            .then(data => {
                setPokemon(data)
                console.log(data)
            })
            .catch(error => console.error(error))
    }, [])

    return <>{`${pokemon?.name} has ${pokemon?.base_experience} experience!`}</>
}

export default App
