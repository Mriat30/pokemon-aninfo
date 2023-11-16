import { Link } from 'react-router-dom'

type NavItemProps = {
    name: string
    icon: string
    iconOpen?: string
    link: string
}

function NavItem(props: NavItemProps) {
    const { name, icon, link } = props

    return (
        <Link to={link}>
            <li className='hover:underline hover:underline-offset-8 hover:decoration-primary hover:decoration-2 cursor-pointer'>
                <img src={icon} className='w-full h-[50px]' />
            </li>
        </Link>
    )
}

export default NavItem
