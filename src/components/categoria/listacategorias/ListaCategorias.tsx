import { useEffect, useState } from 'react';
import { SyncLoader } from 'react-spinners'; 
import { buscar } from '../../../services/Service';
import type Categoria from '../../../models/categoria/Categoria';
import CardCategoria from '../cardcategoria/CardCategoria';

function ListaCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    async function buscarCategorias() {
        try {
            await buscar('/categorias', setCategorias);
        } catch (error: any) {
            console.error("Erro ao buscar categorias", error);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        buscarCategorias();
    }, [categorias.length]);

    return (
        <>
            {isLoading && (
                <div className="flex justify-center items-center h-[60vh]">
                    
                    <SyncLoader color="#0d9488" loading={isLoading} size={15} />
                </div>
            )}
            <div className="flex justify-center w-full my-10 min-h-[60vh]">
                <div className="container flex flex-col mx-4">
                    {(!isLoading && categorias.length === 0) && (
                        <span className="text-3xl text-center my-12 text-teal-900 font-bold">
                            Nenhuma categoria encontrada.
                        </span>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categorias.map((categoria) => (
                            <CardCategoria key={categoria.id} categoria={categoria} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ListaCategorias;