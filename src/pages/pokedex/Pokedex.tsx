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
        const fetchData = async () => {
          setCargando(true);
          const promises: Promise<void | Pokemon>[] = [];
      
          [1, 2, 3, 4, 5, 6, 7, 8].forEach(() => {
            promises.push(
              api.getPokemonById(Math.floor(Math.random() * 1000)).then((res) => {
                setPokemones((pokemones) => [
                    ...pokemones,
                    { ...res, loaded: false },
                ]);
              })
            );
          });
      
          try {
            await Promise.all(promises);
          } catch (error) {
            console.error("Error al traer pokemones:", error);
          }
      
          setCargando(false);
        };
      
        fetchData();
      }, []);

      const handleImageLoad = (index: number) => {
        const updatedPokemones: Pokemon[] = [...pokemones];
        updatedPokemones[index].loaded = true;
        setPokemones(updatedPokemones);
    }

    return (
        <div className='grid grid-cols-12 gap-6'>
            {cargando ?
                Array.from({length: 16}).map(() => (
                    <div className='col-span-3 rounded border-2 shadow-2xl'>
                        <Skeleton className="w-full md:h-[300px] 2xl:h-[385px]" />
                    </div>
                ))
                :
                pokemones.map(pokemon => (
                <div className='col-span-3 hover:cursor-pointer rounded border-2 shadow-2xl hover:shadow-lg hover:scale-105 hover:duration-150'>
                    <Link to={`${pokemon.name}`}>
                        <div className='space-y-2'>
                            <div className='bg-[#f2f2f2] rounded-lg flex justify-center md:h-[225px] 2xl:h-[300px] items-center'>
                                <img src={pokemon.sprites.other?.['official-artwork'].front_default || ''} onLoad={() => handleImageLoad(pokemon.id)}/>
                                {!pokemon.loaded && <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin"/>}
                            </div>
                            <div className='h-1/4 space-y-2'>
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
                        </div>
                    </Link>
                </div>
            ))}
        </div>
    )
}
