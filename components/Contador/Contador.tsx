"use client";
import {useState, useEffect} from "react"

export default function Contador() {
    const max = 10
    const min = 0
    const [contagem, setContagem] = useState(0)
    let cor = "";
    // number[] --> array de numeros, ([]) é o valor inicial (lista vazia)
    const [historico, setHistorico] = useState<number[]>([]);

    if (contagem >= 0 && contagem <= 3) {
        cor = "text-red-500";
    } else if (contagem >= 4 && contagem <= 7) {
        cor = "text-yellow-500";
    } else if (contagem >= 8 && contagem <= 10) {
        cor = "text-green-500";
    }

    useEffect(() => {
        const valor = localStorage.getItem("contagem");
        const historicoSalvo = localStorage.getItem("historico");

        if (valor !== null) {
            setContagem(Number(valor));
        }

        if (historicoSalvo !== null) {
            setHistorico(JSON.parse(historicoSalvo));
        }
    }, []);

    function atualizarContagem(valor: number) {
        if (valor < min || valor > max) return;

        if (contagem !== valor) {
            setContagem(valor);
            setHistorico(prev => [...prev, valor]);
            localStorage.setItem("contagem", String(valor));
            localStorage.setItem("historico", JSON.stringify([...historico, valor]));
        }

    }
    
  return (
    <div>
        <h2>Contador</h2>
        <p className={cor}>{contagem}</p>
        <button onClick={() => atualizarContagem(contagem + 1)}>Incrementar</button>
        <button onClick={() => atualizarContagem(contagem - 1)}>Decrementar</button>
        <button onClick={() => atualizarContagem(0)}>Reset</button>
        <ul className="historico">{historico.map((valor, i) => <li key={i}>{valor}</li>)}</ul>
    </div>
  )
}
