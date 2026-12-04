"use client";
import React from "react"
import { useState, useEffect } from "react";

export default function Relogio() {

    const [hora, setHora] = useState("");

    useEffect(() => {

        const intervalo = setInterval(() => {
            const data = new Date();
            setHora(data.toLocaleTimeString("pt-PT"));
        }, 1000);

        return () => clearInterval(intervalo);

    }, []);

    return (
        <div>{hora}</div>
    )
}
