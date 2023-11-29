import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { PokemonPage } from './PokemonPage.tsx'
import { Pokedex } from './pages/pokedex'

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />
    },
    {
        path: '/pokedex',
        element: <>Pokedex</>
    },
    {
        path: '/map',
        element: <>Map</>
    },
    {
        path: '/pokemones/:name',
        element: <PokemonPage />
    },
    {
        path: '/pokedex',
        element: <Pokedex />
    }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <RouterProvider router={router} />
    </React.StrictMode>
)
