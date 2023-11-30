import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import {api} from "@/lib/pokeapi";
import {FlavorText, NamedAPIResource, Pokemon, TypeRelations} from "pokenode-ts";
import {Skeleton} from "@/components/ui/skeleton";
import {Badge} from "@/components/ui/badge";
import {Progress} from "@/components/ui/progress";

export const PokemonPage = () => {
    let { name } = useParams()

    const [pokemon, setPokemon] = useState<Pokemon>()
    const [cargando, setCargando] = useState<boolean>(false)
    const [descripcion, setDescripcion] = useState<FlavorText>()
    const [debilidadesYFortalezas, setDebilidadesYFortalezas] = useState<TypeRelations[]>()
    const [debilidades, setDebilidades] = useState<NamedAPIResource[]>()
    const [fortalezas, setFortalezas] = useState<NamedAPIResource[]>()
    const cargarDatos = () => {
        if (name) {
            setCargando(true)
            api.getPokemonByName(name)
                .then(data => {
                    setPokemon(data)
                    api.getPokemonSpeciesByName(data.name)
                        .then((res) => setDescripcion(res.flavor_text_entries.find(entry => entry.language.name === 'en')))
                    
                    let tempTypes: TypeRelations[] = []
                    data.types.map((pokemon) => {
                        api.getTypeByName(pokemon.type.name).then((res) => {
                            tempTypes = [...tempTypes, res.damage_relations]
                            setDebilidadesYFortalezas(tempTypes)
                        })
                    })
                })
                .catch(error => console.error(error))
                .finally(() => setCargando(false))
        }
    }

    useEffect(() => {
        cargarDatos()
    }, [name])

    const eliminarDuplicadas = (damages: NamedAPIResource[]) => {
        const uniqueArray = damages.filter(
            (value, index, self) => self.findIndex((v) => v.name === value.name) === index
        );
        return uniqueArray;
    };

    const setearProsYCons = (array: TypeRelations[]) => {
        const allDoubleDamageFrom: NamedAPIResource[] = array.flatMap((pokemon) => pokemon.double_damage_from)
        const uniqueDoubleDamageFrom = eliminarDuplicadas(allDoubleDamageFrom)
        setDebilidades(uniqueDoubleDamageFrom)
        const allDoubleDamageTo: NamedAPIResource[] = array.flatMap((pokemon) => pokemon.double_damage_to)
        const uniqueDoubleDamageTo = eliminarDuplicadas(allDoubleDamageTo)
        setFortalezas(uniqueDoubleDamageTo)
    }
    
    useEffect(() => {
        debilidadesYFortalezas && debilidadesYFortalezas.length !== 0 && setearProsYCons(debilidadesYFortalezas)
    }, [debilidadesYFortalezas])

    return (
        <div className='h-full'>
            {cargando ?
                <div className='text-center'>
                    <Skeleton className="w-[600px] h-[600px]"/>
                </div>
                :
                pokemon && descripcion && debilidadesYFortalezas &&
                <>
                    <div className='text-2xl font-semibold'>
                        <p className='text-center'>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</p>
                    </div>
                    <div className='flex flex-row items-center justify-center h-full pt-6'>
                        <div className='grid grid-cols-2 gap-4'>
                            <div className='pr-2'>
                                <div className='bg-[#f2f2f2] rounded-lg'>
                                    <img src={pokemon.sprites.other?.['official-artwork'].front_default || ''} />
                                </div>
                                <div className='bg-[#dbdbdb] p-6 border rounded-md mt-4'>
                                    {pokemon.stats.map((stat, idx) => (
                                        <div key={idx} className='flex flex-row items-center justify-center'>
                                            <div className='basis-1/5 font-medium text-lg'>{stat.stat.name.charAt(0).toUpperCase() + stat.stat.name.slice(1)}</div>
                                            <div className='basis-3/5'>
                                                <Progress max={200} value={stat.base_stat} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <div>
                                    {descripcion.flavor_text}
                                </div>
                                <div className='mt-4 bg-[#359cf0] p-6 border rounded-md grid grid-cols-2 justify-between gap-4'>
                                    <div>
                                        <p className='text-white text-lg font-medium'>Altura</p>
                                        <p className={'font-medium'}>{`${(pokemon.height/10).toFixed(1)} m`}</p>
                                    </div>
                                    <div>
                                        <p className='text-white text-lg font-medium'>Categoria</p>
                                        <p className={'font-medium'}>-</p>
                                    </div>
                                    <div>
                                        <p className='text-white text-lg font-medium'>Peso</p>
                                        <p className={'font-medium'}>{`${(pokemon.weight/10).toFixed(1)} kg`}</p>
                                    </div>
                                    <div>
                                        <p className='text-white text-lg font-medium'>Habilidad</p>
                                        <p className={'font-medium'}>{pokemon.abilities[0].ability.name.charAt(0).toUpperCase() + pokemon.abilities[0].ability.name.slice(1)}</p>
                                    </div>
                                    <div>
                                        <p className='text-white text-lg font-medium'>Sexo</p>
                                        <img className='h-[35px] w-[35px] pt-2'
                                             src='../../../public/images/gender-intersex-thin-svgrepo-com.svg'/>
                                    </div>
                                </div>
                                <div className='pt-6'>
                                    <div>
                                        <p className='text-xl font-semibold'>
                                            Tipo
                                        </p>
                                        <div className='grid grid-cols-3 gap-4 pt-4'>
                                            <div className='space-x-2'>
                                                {pokemon.types.map(type => (
                                                    <Badge size='medium' type={type.type.name}>
                                                        {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className='pt-4'>
                                        <p className='text-xl font-semibold'>
                                            Debilidades
                                        </p>
                                        <div className='grid grid-cols-3 gap-4 pt-4'>
                                            <div className='space-x-2 space-y-2'>
                                                {debilidades && debilidades.map(type => (
                                                        <Badge size='medium' type={type.name}>
                                                            {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
                                                        </Badge>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    </div>
                                    <div className='pt-4'>
                                        <p className='text-xl font-semibold'>
                                            Fuerte Contra
                                        </p>
                                        <div className='grid grid-cols-3 gap-4 pt-4'>
                                            <div className='space-x-2 space-y-2'>
                                                {fortalezas && fortalezas.map(type => (
                                                    <Badge size='medium' type={type.name}>
                                                        {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
                                                    </Badge>
                                                ))
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>

            }
        </div>
    )
}




