import { useState } from 'react'
import { Link } from 'react-router-dom'

type NavItemProps = {
    name: string
    icon: string
    iconOpen: string
    link: string
}

function NavItem(props: NavItemProps) {
    const { name, icon, link, iconOpen } = props

    const [isHovered, setIsHovered] = useState<boolean>(false)

    return (
        <Link to={link}>
            <li
                className='hover:underline hover:underline-offset-8 hover:decoration-primary hover:decoration-2 cursor-pointer'
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <img src={isHovered ? iconOpen : icon} className='w-full h-[50px]' />
            </li>
        </Link>
    )
}

export default NavItem
