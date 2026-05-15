import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { buscar, deletar } from '../../../services/Service';
import type Categoria from '../../../models/categoria/Categoria';
import { SyncLoader } from 'react-spinners';

function DeletarCategoria() {
    const navigate = useNavigate();
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            console.error("Erro ao buscar", error);
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    async function deletarCategoria() {
        setIsLoading(true);
        try {
            await deletar(`/categorias/${id}`);
            alert('Categoria apagada com sucesso!');
        } catch (error: any) {
            alert('Erro ao apagar a categoria.');
        }
        setIsLoading(false);
        retornar();
    }

    function retornar() {
        navigate('/categorias');
    }

    return (
        <div className='container w-1/3 mx-auto my-12 flex flex-col items-center justify-center min-h-[50vh]'>
            <h1 className='text-4xl text-center font-bold text-teal-900 my-4'>Deletar Categoria</h1>
            <p className='text-center font-semibold mb-4 text-teal-800'>
                Você tem certeza de que deseja apagar a categoria a seguir?
            </p>
            <div className='border-4 border-teal-800 rounded-3xl overflow-hidden w-full shadow-[8px_8px_0px_0px_#115e59]'>
                <header className='py-4 px-6 bg-teal-600 text-white font-black text-xl uppercase'>Categoria</header>
                <div className="p-6 bg-white">
                    <p className='text-2xl font-black text-teal-950'>{categoria.tipo}</p>
                </div>
                <div className="flex border-t-4 border-teal-800">
                    <button className='text-white bg-teal-500 hover:bg-teal-400 w-full py-4 border-r-4 border-teal-800 font-bold uppercase transition-colors' onClick={retornar}>
                        Não
                    </button>
                    <button 
                        className='w-full text-white bg-orange-500 hover:bg-orange-400 flex items-center justify-center font-bold uppercase transition-colors min-h-14' 
                        onClick={deletarCategoria}>
                        {isLoading ? (
                            <SyncLoader color="#ffffff" loading={isLoading} size={8} />
                        ) : (
                            <span>Sim</span>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeletarCategoria;