import NavItem from './NavItem'

const navItems = [
    {
        name: 'Pokédex',
        icon: '/images/closed-pokedex.svg',
        iconOpen: '/images/open-pokedex.svg',
        link: '/pokedex'
    },
    {
        name: 'Mapa',
        icon: '/images/map-open.svg',
        iconOpen: '/images/map-closed.svg',
        link: '/map'
    }
] as const

// bg-[#2b71b2] border-[#ddbf50]

function Layout() {
    return (
        <div>
            <nav>
                <ul className='space-x-16 flex justify-start items-center'>
                    {navItems.map(item => (
                        <NavItem name={item.name} icon={item.icon} link={item.link} iconOpen={item.iconOpen} />
                    ))}
                </ul>
            </nav>
        </div>
    )
}

export default Layout
