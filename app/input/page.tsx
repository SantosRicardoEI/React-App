"use client";
import {useState} from "react"
import tecnologias from "@/app/data/tecnologias.json"


export default function Page() {

    // Variaveis
    const [texto, setTexto] = useState("");

    const opcoes = tecnologias.map(tecnologia => tecnologia.title);

    const [tarefas, setTarefas] = useState<string[]>([]);
    const [novaTarefa, setNovaTarefa] = useState("");
    
    // Funções
    function adicionarTarefa() {
        if (novaTarefa.trim() !== "") {
            setTarefas([...tarefas, novaTarefa.trim()]);
            setNovaTarefa("");
        }
    }

    function removerTarefa(indice: number) {  
        setTarefas(tarefas.filter((tarefa, i) => i !== indice));
    }

    //return
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2>Texto a mostrar</h2>
                <input
                    type="text"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                    placeholder="Insira o texto a mostrar..."
                />
                <p>{texto}</p>
            </div>

            <div>
                <h2>EscolherTecnologia</h2>
                <select>
                    {opcoes.map((opcao, i) => <option key={i} value={opcao}>{opcao}</option>)}
                </select>
            </div>

            <div>
                <h2>Adicionar Tarefa</h2>
                <input
                    type="text"
                    value={novaTarefa}
                    onChange={(e) => setNovaTarefa(e.target.value)}
                    placeholder="Nova tarefa"
                />

                <button onClick={adicionarTarefa}>
                    Adicionar
                </button>
            </div>

            <div>
                <h2>Lista de Tarefas</h2>
                <ul className="Tarefas">
                    {tarefas.map((tarefa, i) => (
                        <li key={i}>
                            {tarefa}
                            <button onClick={() => removerTarefa(i)}>
                                Remover
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
