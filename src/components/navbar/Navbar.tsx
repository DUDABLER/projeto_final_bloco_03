import { Pill } from "@phosphor-icons/react";

function Navbar() {
    return (
        <div className='w-full flex justify-center py-4 bg-teal-600 text-white shadow-[0_4px_0_0_#115e59] relative z-50'>
            <div className="container flex justify-between text-lg mx-8 items-center">
                <div className="text-2xl font-extrabold tracking-wider flex items-center gap-2 bg-teal-700 px-4 py-1.5 rounded-2xl shadow-inner cursor-pointer">
                    <Pill size={28} weight="bold" />
                    <span>FarmaGen</span>
                </div>

                <div className='flex gap-6 font-bold text-sm uppercase tracking-wide items-center'>
                    <span className='hover:text-teal-200 transition-colors bg-teal-800/30 px-3 py-1.5 rounded-xl cursor-pointer'>Categorías</span>
                    <span className='hover:text-teal-200 transition-colors bg-teal-800/30 px-3 py-1.5 rounded-xl cursor-pointer'>Cadastrar Categoría</span>
                </div>
            </div>
        </div>
    );
}

export default Navbar;