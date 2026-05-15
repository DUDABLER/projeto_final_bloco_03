import { Pill } from "@phosphor-icons/react";
import farmagenLogo from '../../assets/farmagen-logo.png'; 

function Home() {
    return (
        <>
            <div className="bg-emerald-50 flex justify-center py-12 px-4 min-h-125 relative overflow-hidden">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-200/40 rounded-full blur-xl"></div>
                <div className="absolute -bottom-10 right-10 w-60 h-60 bg-emerald-200/30 rounded-full blur-2xl"></div>

                <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-6xl relative z-10">
                    
                    <div className="flex flex-col gap-6 items-center md:items-start justify-center py-10 px-10 bg-white border-4 border-teal-800 rounded-3xl shadow-[-10px_10px_0px_0px_#115e59]">
                        <h2 className="text-4xl md:text-5xl font-black text-teal-950 leading-tight text-center md:text-left flex items-center gap-3">
                            <Pill size={48} className="text-teal-600"/>
                            Seja Bem Vinde!
                        </h2>
                        <p className="text-lg font-bold text-teal-800 text-center md:text-left">
                            Encontre os melhores medicamentos, cuidados pessoais e suporte farmacêutico num só lugar na FarmaGen.
                        </p>

                        <div className="flex justify-around gap-4 pt-4 w-full md:w-auto">
                            <button className="bg-orange-400 text-teal-950 font-black px-8 py-4 rounded-2xl border-4 border-teal-950 shadow-[-5px_5px_0px_0px_#115e59] hover:translate-x-1 hover:-translate-y-1 hover:shadow-[-7px_7px_0px_0px_#115e59] transition-all active:translate-x-0 active:translate-y-0 text-lg">
                                Explorar Categorias
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-center items-center">
                        <div className="max-w-md md:max-w-lg drop-shadow-[-12px_12px_0px_rgba(17,94,89,0.8)]">
                            <img 
                                src={farmagenLogo} 
                                alt="Logo FarmaGen Ilustrado" 
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </div>

                </div>
            </div>

            <div className="bg-white py-12 text-center text-gray-400 font-medium italic border-t-4 border-dashed border-teal-200">
                [Espaço para a Lista de Categorias - Etapa 3]
            </div>
        </>
    );
}

export default Home;