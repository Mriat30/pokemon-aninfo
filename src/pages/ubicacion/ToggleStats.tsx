import { PokemonCard } from '@/components/PokemonCard'
import PokemonStats from '@/components/PokemonStats'
import { useState } from 'react'

const ToggleStats = ({ name }: { name: string }) => {
    const [showStats, setShowStats] = useState<boolean>(false)

    return (
        <div onClick={() => setShowStats(a => !a)}>
            {showStats ? <PokemonStats name={name} /> : <PokemonCard nameOrId={name} />}
        </div>
    )
}

export default ToggleStats
