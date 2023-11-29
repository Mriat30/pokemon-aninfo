import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/pokeapi'
import { Pokemon } from 'pokenode-ts'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export const Pokedex = () => {
    const [pokemones, setPokemones] = useState<Pokemon[]>([])

    useEffect(() => {
        ;[1, 2, 3, 4, 5, 6, 7, 8].forEach(() => {
            api.getPokemonById(Math.floor(Math.random() * 1000)).then(res => {
                setPokemones(pokemones => [...pokemones, res])
            })
        })
    }, [])

    return (
        <div className='grid grid-cols-12 gap-4'>
            {pokemones.map(pokemon => (
                <div className='col-span-3 hover:cursor-pointer'>
                    <Link to={`${pokemon.id}`}>
                        <div className='space-y-2'>
                            <div className='bg-[#f2f2f2] rounded-xl'>
                                <img src={pokemon.sprites.other?.['official-artwork'].front_default || ''} />
                            </div>
                            <div className='text-2xl'>
                                <p>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</p>
                            </div>
                            <div className='space-x-2'>
                                {pokemon.types.map(type => (
                                    <Badge size='medium' type={type.type.name}>
                                        {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </Link>
                </div>
            ))}
        </div>
    )
}
