import NavItem from './NavItem'

const navItems = [
    {
        name: 'Home',
        icon: '',
        link: ''
    },
    {
        name: 'Pokédex',
        icon: '',
        link: ''
    },
    {
        name: 'Mapa',
        icon: '',
        link: ''
    }
] as const

function Layout() {
    return (
        <div className='bg-[#2b71b2] h-3/4 w-2/3 border-[#ddbf50] border-double border-8 rounded-md shadow-2xl shadow-black'>
            <nav className='p-2 h-full'>
                <ul className='space-x-5 h-full flex justify-around'>
                    {navItems.map(item => (
                        <NavItem name={item.name} icon={item.icon} />
                    ))}
                </ul>
            </nav>
        </div>
    )
}

export default Layout
