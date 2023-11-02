import { useEffect, useState } from 'react'
import { PokemonClient } from 'pokenode-ts'
import { useParams } from 'react-router-dom'

export const PokemonPage = () => {
    let { name } = useParams()

    const api = new PokemonClient()

    const [pokemon, setPokemon] = useState<string>()

    useEffect(() => {
        name &&
            api
                .getPokemonByName(name)
                .then(data => {
                    setPokemon(data.name)
                    console.log(data.name)
                })
                .catch(error => console.error(error))
    }, [name])

    return <div>{pokemon}</div>
}
