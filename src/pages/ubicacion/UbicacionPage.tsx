import { PokemonCard } from '@/components/PokemonCard'
import { locationClient } from '@/lib/pokeapi'
import { LocationArea } from 'pokenode-ts'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ubicaciones, Ubicacion } from '../map/ubicaciones'
import { Button } from '@/components/ui/button'

export const UbicacionPage = () => {
    let { location } = useParams()
    const [locationArea, setLocationArea] = useState<LocationArea>()
    const [ubicacion, setUbicacion] = useState<Ubicacion>()

    useEffect(() => {
        location && locationClient.getLocationAreaByName(location).then(res => setLocationArea(res))
        const ubicacion = ubicaciones.find(u => u.real_pokemon_location === location)
        console.log(ubicacion)
        ubicacion && setUbicacion(ubicacion)
    }, [location])

    return (
        <div
            className='bg-origin-border bg-top bg-cover bg-no-repeat min-w-screen min-h-screen contrast-50
            '
            style={{
                backgroundImage: `url('${ubicacion?.image}')`
            }}
        >
            <p>{ubicacion?.name}</p>
            <div className='grid grid-cols-12 gap-6'>
                {locationArea?.pokemon_encounters.map(p => {
                    return (
                        <div className='space-y-2 col-span-3'>
                            <PokemonCard nameOrId={p.pokemon.name} />
                            <div className='flex justify-center w-full'>
                                <Button variant='destructive'>Atacar</Button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default UbicacionPage
