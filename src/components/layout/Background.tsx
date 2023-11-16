import { ReactNode } from 'react'

function Background({ children }: { children: ReactNode }) {
    return (
        <div>
            <div className='bg-[url(/city.jpg)] bg-origin-border bg-top bg-cover bg-no-repeat bg-scroll min-w-screen min-h-screen'>
                <div className='grid-cols-12 flex justify-between h-screen w-full'>
                    <div className='bg-gradient-to-r from-transparent to-white/50 col-span-3 w-full'></div>
                    <div className='bg-white/50 col-span-6 w-full'>{children}</div>
                    <div className='bg-gradient-to-l from-transparent to-white/50 col-span-3 w-full'></div>
                </div>
            </div>
        </div>
    )
}

export default Background
