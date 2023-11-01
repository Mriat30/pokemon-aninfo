import { PokemonClient } from 'pokenode-ts'
import { useEffect } from 'react'

function App() {
    const api = new PokemonClient()

    useEffect(() => {
        api.getPokemonByName('luxray')
            .then(data => console.log(data.name)) // will output "Luxray"
            .catch(error => console.error(error))
    }, [])

    return <></>
}

export default App
