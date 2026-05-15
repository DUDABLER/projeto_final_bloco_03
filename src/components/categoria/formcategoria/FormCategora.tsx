import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { atualizar, buscar, cadastrar } from '../../../services/Service';
import type Categoria from '../../../models/categoria/Categoria';
import { SyncLoader } from 'react-spinners';

function FormCategoria() {
    const navigate = useNavigate();
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            console.error("Erro ao buscar categoria", error);
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        });
    }

    async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if (id !== undefined) {
            try {
            
                await atualizar(`/categorias`, categoria, setCategoria);
                alert('Categoria atualizada com sucesso!');
            } catch (error: any) {
                alert('Erro ao atualizar a Categoria.');
            }
        } else {
            try {
                
                await cadastrar(`/categorias`, { tipo: categoria.tipo }, setCategoria);
                alert('Categoria cadastrada com sucesso!');
            } catch (error: any) {
                alert('Erro ao cadastrar a Categoria.');
            }
        }
        setIsLoading(false);
        retornar();
    }

    function retornar() {
        navigate('/categorias');
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto my-12 min-h-[50vh]">
            <h1 className="text-4xl text-center font-bold text-teal-900 my-8">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>
            <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="tipo" className="text-teal-800 font-bold">Tipo da Categoria</label>
                    <input
                        type="text"
                        placeholder="Ex: Medicamentos, Cosméticos..."
                        name='tipo'
                        className="border-2 border-teal-700 rounded-lg p-2"
                        value={categoria.tipo || ''}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />
                </div>
                <button
                    className="rounded-lg text-teal-950 bg-orange-400 hover:bg-orange-500 w-1/2 py-4 
                    mx-auto font-black flex justify-center shadow-[-3px_3px_0px_0px_#115e59] border-2
                    border-teal-900 transition-all active:translate-y-1 active:-translate-x-1 active:shadow-none 
                    cursor-pointer items-center min-h-14"
                    type="submit">
                    {isLoading ? (
                        <SyncLoader color="#115e59" loading={isLoading} size={8} />
                    ) : (
                        id !== undefined ? 'Editar' : 'Cadastrar'
                    )}
                </button>
            </form>
        </div>
    );
}

export default FormCategoria;