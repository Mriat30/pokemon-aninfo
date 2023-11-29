import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/pokeapi'
import { Pokemon } from 'pokenode-ts'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {Skeleton} from "@/components/ui/skeleton";

export const Pokedex = () => {
    const [pokemones, setPokemones] = useState<Pokemon[]>([])
    const [cargando, setCargando] = useState<boolean>(false)

    useEffect(() => {
        setCargando(true)
        ;[1, 2, 3, 4, 5, 6, 7, 8].forEach(() => {
            api.getPokemonById(Math.floor(Math.random() * 1000)).then(res => {
                setPokemones(pokemones => [...pokemones, res])
                setCargando(false)
            })
        })
    }, [])

    return (
        <div className='grid grid-cols-12 gap-6'>
            {cargando ?
                Array.from(Array(8).keys()).map(() => (
                    <Skeleton className="w-[400px] h-[400px]" />
                ))
                :
                pokemones.map(pokemon => (
                <div className='col-span-3 hover:cursor-pointer rounded border-2 border-blue-400 shadow-2xl hover:shadow-lg hover:scale-105 hover:duration-150'>
                    <Link to={`${pokemon.name}`}>
                        <div className='space-y-2'>
                            <div className='bg-[#f2f2f2] rounded-lg'>
                                <img src={pokemon.sprites.other?.['official-artwork'].front_default || ''} />
                            </div>
                            <div className='text-2xl'>
                                <p className='text-center'>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</p>
                            </div>
                            <div className='space-x-2 text-center pb-3'>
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
