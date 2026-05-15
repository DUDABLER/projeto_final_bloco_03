import { Link } from "react-router-dom";
import { Pill } from "@phosphor-icons/react";

function Navbar() {
    return (
        <div className='w-full flex justify-center py-4 bg-teal-600 text-white shadow-[0_4px_0_0_#115e59] relative z-50'>
            <div className="container flex justify-between text-lg mx-8 items-center">
            
                <Link to='/home' className="text-2xl font-extrabold tracking-wider flex items-center gap-2 bg-teal-700 px-4 py-1.5 rounded-2xl shadow-inner hover:bg-teal-800 transition-all">
                    <Pill size={28} weight="bold" />
                    <span>FarmaVida</span>
                </Link>

                <div className='flex gap-6 font-bold text-sm uppercase tracking-wide items-center'>
                    <Link to='/categorias' className='hover:text-teal-200 transition-colors bg-teal-800/30 px-3 py-1.5 rounded-xl'>
                        Categorías
                    </Link>
                    <Link to='/cadastrarcategoria' className='hover:text-teal-200 transition-colors bg-teal-800/30 px-3 py-1.5 rounded-xl'>
                        Cadastrar Categoría
                    </Link>
                </div>
                
            </div>
        </div>
    );
}

export default Navbar;