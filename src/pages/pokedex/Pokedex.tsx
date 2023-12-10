import { Link } from 'react-router-dom'
import { PokemonCard } from '@/components/PokemonCard'

export const Pokedex = () => {
    return (
        <div className='grid grid-cols-12 gap-6'>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(() => {
                const randomId = Math.floor(Math.random() * 1000)

                return (
                    <div className='col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3'>
                        <Link to={`${randomId}`}>
                            <PokemonCard nameOrId={randomId} />
                        </Link>
                    </div>
                )
            })}
        </div>
    )
}
