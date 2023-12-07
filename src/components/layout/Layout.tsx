import { Info } from 'lucide-react'
import NavItem from './NavItem'
import {ReactNode} from "react";

const navItems = [
    {
        name: 'Pokédex',
        icon: '/images/closed-pokedex.svg',
        iconOpen: '/images/open-pokedex.svg',
        link: '/pokedex'
    },
    {
        name: 'Map',
        icon: '/images/map-open.svg',
        iconOpen: '/images/map-closed.svg',
        link: '/map'
    }
] as const

// bg-[#2b71b2]public/images/map.svg]

interface LayoutProps {
    children: ReactNode
}

function Layout({children}: LayoutProps) {
    return (
        <div>
            <div className='flex items-center justify-between'>
                <nav>
                    <div className='space-x-16 flex justify-start items-center'>
                        {navItems.map((item, index) => (
                            <NavItem key={index} name={item.name} icon={item.icon} link={item.link} iconOpen={item.iconOpen} />
                        ))}
                    </div>
                </nav>
                <div className='cursor-pointer'>
                    <Info
                        height={'50px'}
                        width={'50px'}
                        className='hover:scale-110 duration-300 transform transition-transform rounded-full bg-yellow-400 hover:bg-blue-600 hover:text-yellow-400 text-blue-600'
                    />
                </div>
            </div>
            <div className='mt-8'>
                {children}
            </div>
        </div>
    )
}

export default Layout
