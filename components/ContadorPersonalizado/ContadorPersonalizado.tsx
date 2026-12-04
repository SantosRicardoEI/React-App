"use client";

import { useState, useEffect } from "react";

export default function ContadorPersonalizado({ title }: { title: string }) {

    const [count, setCount] = useState(0);

    const chave = `likes-${title}`;

    useEffect(() => {
        const valor = localStorage.getItem(chave);

        if (valor !== null) {
            setCount(Number(valor));
        }
    }, [chave]);

    function incrementar() {
        setCount(count + 1);
        localStorage.setItem(chave, String(count + 1));
    }

    return (
        <button
            className="text-red-500 text-xl hover:scale-125 transition"
            onClick={incrementar}
        >
            ♥ {count}
        </button>
    )
}