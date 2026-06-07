"use client";
import { useState } from "react";
import { 
    FaThermometerHalf, 
    FaWind, 
    FaTint, 
    FaCloudSun, 
    FaUmbrella, 
    FaPen 
} from "react-icons/fa";

const styles = {
    contenedor: "w-full max-w-xs sm:max-w-xl bg-slate-900 text-slate-100 rounded-3xl p-5 sm:p-6 shadow-2xl border border-slate-800 font-sans",
    headerContainer: "relative flex items-center justify-between border-b border-slate-800 pb-3 mb-4 group",
    titleInput: "w-full bg-transparent text-xl sm:text-2xl font-black text-slate-100 placeholder-slate-500 focus:outline-none focus:text-indigo-400 transition-colors pr-8 cursor-pointer",
    editIcon: "absolute right-1 text-sm text-slate-500 group-hover:text-slate-300 pointer-events-none transition-colors",
    listaContenedor: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4",
    listItem: "flex justify-between items-center bg-slate-800/40 hover:bg-slate-800 rounded-2xl px-4 py-3 border border-slate-800/50 transition-colors",
    itemLeft: "flex items-center gap-3",
    itemLabel: "text-xs sm:text-sm font-medium text-slate-400",
    itemValue: "text-xs sm:text-sm font-semibold text-slate-200",
    helperText: "text-xs sm:text-sm text-slate-500 italic pt-4 text-center"
};

export default function Clima() {
    const [ciudad, setCiudad] = useState("");
    const [clima, setClima] = useState(null);

    async function obtenerClima() {
        // Si la ciudad esta vacia salir
        if (!ciudad.trim()) return;
        
        try {
            // Indice para recoger los datos de la ciudad
            const url = `https://wttr.in/${encodeURIComponent(`${ciudad}, Chile`)}?format=j1`;
            // Extraer los datos de la ciudad elegida
            const respuesta = await fetch(url);
            // Transformar los datos en un formato utilizable
            const datos = await respuesta.json();

            // Verificar si aparecen datos en esa ciudad
            if (!datos.current_condition) {
                alert("Ciudad no encontrada");
                return;
            }
            
            setClima(datos);
        } catch (error) {
            console.error("Error obteniendo clima:", error);
        }
    }

    // El signo ? es para evitar romper con "null"
    // Apunta directamente a las condiciones actuales del clima
    const current = clima?.current_condition?.[0];
    // Apunta al pronóstico por horas del día de hoy
    const hourly = clima?.weather?.[0]?.hourly?.[0];

    const manejarSubmit = (e) => {
        // Evita que la página se recargue
        e.preventDefault();

        // Llamada a la funcion principal
        obtenerClima();
        
        //Desactiva el teclado de la pantalla
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    };

    return (
        <div className={styles.contenedor}>
            {/* Form guarda al presionar Enter o buscar(en moviles) */}
            <form onSubmit={manejarSubmit} className={styles.headerContainer}>
                <input
                    type="text"
                    // Cambia el boton inferior por una lupa
                    enterKeyHint="search"
                    placeholder="Escribe una ciudad de chile..."
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    className={styles.titleInput}
                />
                <FaPen className={styles.editIcon} />
            </form>

            {/* Seccion del clima (Si el clima es True lo muestra)*/}
            {clima ? (
                // Condicion del clima (soleado,lluvioso,nublado...etc)
                <div className={styles.listaContenedor}>
                    <div className={`${styles.listItem} sm:col-span-2 bg-gradient-to-r from-slate-800/80 to-slate-800/40`}>
                        <div className={styles.itemLeft}>
                            <FaCloudSun className="text-yellow-500 text-xl" />
                            <span className={styles.itemLabel}>Condición</span>
                        </div>
                        <span className={`${styles.itemValue} text-indigo-300 font-bold`}>
                            {/*
                            current: Entra al estado del clima actual.
                            ?.lang_es: Busca la propiedad del idioma español.
                            ?.[0]: Como lang_es es una lista ([...]),
                            le dice: "Entra al primer casillero de la lista (el índice 0)".
                            ?.value: Dentro de ese casillero hay otro objeto,
                            así que entra a la etiqueta llamada value, que es donde vive el texto final 
                            */}
                            {current?.lang_es?.[0]?.value || current?.weatherDesc?.[0]?.value}
                        </span>
                    </div>

                    {/* Temperatura */}
                    <div className={styles.listItem}>
                        <div className={styles.itemLeft}>
                            <FaThermometerHalf className="text-red-500 text-lg" />
                            <span className={styles.itemLabel}>Temperatura</span>
                        </div>
                        <span className={styles.itemValue}>{current?.temp_C}°C</span>
                    </div>

                    {/* Sensacion termica */}
                    <div className={styles.listItem}>
                        <div className={styles.itemLeft}>
                            <FaThermometerHalf className="text-orange-400 text-lg opacity-70" />
                            <span className={styles.itemLabel}>Sensación térmica</span>
                        </div>
                        <span className={styles.itemValue}>{current?.FeelsLikeC}°C</span>
                    </div>

                    {/* Viento */}
                    <div className={styles.listItem}>
                        <div className={styles.itemLeft}>
                            <FaWind className="text-blue-400 text-lg" />
                            <span className={styles.itemLabel}>Viento</span>
                        </div>
                        <span className={styles.itemValue}>{current?.windspeedKmph} km/h</span>
                    </div>

                    {/* Humedad */}
                    <div className={styles.listItem}>
                        <div className={styles.itemLeft}>
                            <FaTint className="text-blue-500 text-lg" />
                            <span className={styles.itemLabel}>Humedad</span>
                        </div>
                        <span className={styles.itemValue}>{current?.humidity}%</span>
                    </div>

                    {/* Probabilidad de lluvia (Si es undefined el bloque no aparece)*/}
                    {hourly?.chanceofrain && (
                        <div className={`${styles.listItem} sm:col-span-2 md:col-span-1`}>
                            <div className={styles.itemLeft}>
                                <FaUmbrella className="text-indigo-500 text-lg" />
                                <span className={styles.itemLabel}>Prob. Lluvia</span>
                            </div>
                            <span className={styles.itemValue}>{hourly.chanceofrain}%</span>
                        </div>
                    )}
                </div>
            ) : (
                <p className={styles.helperText}>
                    Presione ENTER o BUSCAR en su teclado para ver el clima.
                </p>
            )}
        </div>
    );
}