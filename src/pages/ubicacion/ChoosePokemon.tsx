import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogClose, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Pokedex } from '../pokedex'

function ChoosePokemon({ open }: { open: boolean }) {
    return (
        <Dialog open={open}>
            <DialogContent className='space-y-3 w-full h-full flex flex-grow flex-col'>
                <DialogHeader className='space-y-4'>
                    <DialogTitle className='flex flex-row items-center space-x-4 text-xl'>
                        <h1>Elegí un Pokémon para luchar!</h1>
                    </DialogTitle>
                </DialogHeader>
                <div className='flex flex-grow overflow-auto overflow-x-hidden'>
                    <Pokedex />
                </div>
                <DialogFooter className='grid grid-cols-2 w-full'>
                    <DialogClose asChild>
                        <Button
                            type='submit'
                            variant={'outline'}
                            className='bg-[#40d485] font-semibold text-white hover:bg-white hover:text-[#40d485] hover:border-[#40d485] hover:border-2'
                        >
                            Comenzar
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default ChoosePokemon
