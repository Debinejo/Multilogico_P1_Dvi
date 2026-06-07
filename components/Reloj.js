"use client";
import { useEffect, useState } from "react";

export default function Reloj() {
    const [tiempo, setTiempo] = useState(null);

    useEffect(() => {
        const actualizarHora = () => {
            setTiempo(
                new Date().toLocaleTimeString("es-CL", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: "America/Santiago",
                })
            );
        };

        actualizarHora();

        const intervalo = setInterval(actualizarHora, 1000);

        return () => clearInterval(intervalo);
    }, []);

    // Evita renderizar algo distinto entre server y client
    if (!tiempo) return null;

    return <span className="text-lg font-semibold mr-3">{tiempo}</span>;
}