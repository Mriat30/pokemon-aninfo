type NavItemProps = {
    name: string
    icon: string
    link?: string
}

function NavItem(props: NavItemProps) {
    const { name, icon } = props

    return (
        <li className='hover:underline hover:underline-offset-8 hover:decoration-primary hover:decoration-2 cursor-pointer'>
            {icon} {name}
        </li>
    )
}

export default NavItem
