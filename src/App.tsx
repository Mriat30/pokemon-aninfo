import {Pokemon, PokemonClient} from 'pokenode-ts'
import { useEffect, useState } from 'react'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

function App() {
    const api = new PokemonClient()

    const [pokemon, setPokemon] = useState<Pokemon>()

    useEffect(() => {
        api.getPokemonByName('luxray')
            .then(data => {
                setPokemon(data)
                console.log(data)
            })
            .catch(error => console.error(error))
    }, [])

    return <>
        {`${pokemon?.name} has ${pokemon?.base_experience} experience!`}
        <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </>
}

export default App
