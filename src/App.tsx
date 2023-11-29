import { Pokemon } from 'pokenode-ts'
import { useEffect, useState } from 'react'
import { api } from './lib/pokeapi'
import { Pokemon, PokemonClient } from 'pokenode-ts'
import { useEffect, useState } from 'react'
import Background from './components/layout/Background'
import Layout from './components/layout/Layout'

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

    return (
        <>
            <Background>
                <Layout></Layout>
            </Background>
            {/* {`${pokemon?.name} has ${pokemon?.base_experience} experience!`}
            <Accordion type='single' collapsible className='w-full'>
                <AccordionItem value='item-1'>
                    <AccordionTrigger>Is it accessible?</AccordionTrigger>
                    <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
                </AccordionItem>
            </Accordion> */}
        </>
    )
}

export default App
