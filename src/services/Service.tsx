import axios from "axios";


const api = axios.create({
    baseURL: 'http://localhost:4000' 
})

// Método R (Read) 
export const buscar = async(url: string, setDados: Function) => {
    const resposta = await api.get(url)
    setDados(resposta.data)
}

// Método C (Create) 
export const cadastrar = async(url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}

// Método U (Update) 
export const atualizar = async(url: string, dados: Object, setDados: Function) => {
    const resposta = await api.put(url, dados)
    setDados(resposta.data)
}

// Método D (Delete)
export const deletar = async(url: string) => {
    await api.delete(url)
}