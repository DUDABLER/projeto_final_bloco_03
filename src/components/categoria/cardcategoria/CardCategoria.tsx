import { Link } from 'react-router-dom'
import type Categoria from '../../../models/categoria/Categoria'

interface CardCategoriaProps {
    categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className='flex flex-col rounded-3xl overflow-hidden justify-between bg-white border-4 border-teal-800 shadow-[8px_8px_0px_0px_#115e59] hover:shadow-[10px_10px_0px_0px_#115e59] transition-all hover:-translate-y-1 hover:-translate-x-1'>
            <header className='py-4 px-6 bg-teal-600 text-white font-black text-xl border-b-4 border-teal-800 uppercase tracking-wide'>
                Categoria
            </header>
            <div className='p-6 grow'>
                <h3 className='text-2xl font-black text-teal-950 mb-2'>{categoria.tipo}</h3>
            </div>
            <div className="flex border-t-4 border-teal-800">
                <Link to={`/editarcategoria/${categoria.id}`} className='w-full text-white bg-teal-500 hover:bg-teal-400 flex items-center justify-center py-4 font-bold border-r-4 border-teal-800 transition-colors uppercase'>
                    Editar
                </Link>
                <Link to={`/deletarcategoria/${categoria.id}`} className='w-full text-white bg-orange-500 hover:bg-orange-400 flex items-center justify-center py-4 font-bold transition-colors uppercase'>
                    Deletar
                </Link>
            </div>
        </div>
    )
}

export default CardCategoria