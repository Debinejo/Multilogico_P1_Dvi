"use client";
import { FaHandRock, FaHandPaper, FaHandScissors } from "react-icons/fa";
import { useState } from "react";

const styles = {
    contenedor: "h-fit w-80 min-w-80 bg-white rounded-2xl shadow-xl p-6 text-center border border-gray-100 font-sans",
    titulo: "text-xl font-bold text-gray-800 mb-5",
    buttonGroup: "flex justify-between gap-2 mb-6",
    btnOption: "flex-1 py-2.5 text-sm font-semibold rounded-lg border-2 transition-all duration-200",
    btnActive: "bg-indigo-50 text-indigo-600 border-indigo-600",
    btnInactive: "bg-gray-50 text-gray-600 border-transparent hover:bg-gray-100",
    vsContainer: "flex justify-around items-center bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100",
    playerBox: "flex flex-col items-center",
    playerLabel: "text-xs uppercase font-bold text-gray-400 mb-2 tracking-wider",
    iconContainer: "h-12 flex items-center justify-center",
    icon: "text-4xl text-gray-700",
    placeholder: "text-3xl text-gray-300 font-bold",
    vsDivider: "text-xs font-black text-gray-400 bg-white px-2.5 py-1 rounded-full border border-gray-200 shadow-sm",
    btnAction: "w-full py-3 text-base font-semibold bg-indigo-600 text-white rounded-lg shadow-md shadow-indigo-200 hover:bg-indigo-700 active:scale-[0.98] transition-all",
    resultado: "mt-4 text-lg font-bold text-gray-900 animate-fade-in"
};

export default function Juego() {
    const [player, setPlayer] = useState("");
    const [bot, setBot] = useState("");
    const [mensaje, setMensaje] = useState("");

    const opciones = ["piedra", "papel", "tijeras"];

    function getRandomItem(array) {
        if (!array.length) return null;
        return array[Math.floor(Math.random() * array.length)];
    }

    function jugar() {
        if (!player) {
            setMensaje("Elige una opción primero");
            return;
        }

        const nuevaEleccionBot = getRandomItem(opciones);
        setBot(nuevaEleccionBot);

        if (player === nuevaEleccionBot) {
            setMensaje("Empate 🤝");
        } 
        else if (player === "piedra" && nuevaEleccionBot === "tijeras") {
            setMensaje("Ganaste 🎉");
        } 
        else if (player === "tijeras" && nuevaEleccionBot === "papel") {
            setMensaje("Ganaste 🎉");
        } 
        else if (player === "papel" && nuevaEleccionBot === "piedra") {
            setMensaje("Ganaste 🎉");
        } 
        else {
            setMensaje("Has perdido 😢");
        }
    }

    return (
        <div className={styles.contenedor}>
            <h1 className={styles.titulo}>Piedra, Papel o Tijeras</h1>

            {/* BOTONES DE SELECCIÓN */}
            <div className={styles.buttonGroup}>
                <button 
                    className={`${styles.btnOption} ${player === "piedra" ? styles.btnActive : styles.btnInactive}`} 
                    onClick={() => setPlayer("piedra")}
                >
                    Piedra
                </button>

                <button 
                    className={`${styles.btnOption} ${player === "papel" ? styles.btnActive : styles.btnInactive}`} 
                    onClick={() => setPlayer("papel")}
                >
                    Papel
                </button>

                <button 
                    className={`${styles.btnOption} ${player === "tijeras" ? styles.btnActive : styles.btnInactive}`} 
                    onClick={() => setPlayer("tijeras")}
                >
                    Tijeras
                </button>
            </div>

            {/* ÁREA DE ENFRENTAMIENTO */}
            <div className={styles.vsContainer}>
                {/* PLAYER */}
                <div className={styles.playerBox}>
                    <p className={styles.playerLabel}>Tú</p>
                    <div className={styles.iconContainer}>
                        {player === "piedra" && <FaHandRock className={styles.icon} />}
                        {player === "papel" && <FaHandPaper className={styles.icon} />}
                        {player === "tijeras" && <FaHandScissors className={styles.icon} />}
                        {!player && <span className={styles.placeholder}>?</span>}
                    </div>
                </div>

                <div className={styles.vsDivider}>VS</div>

                {/* BOT */}
                <div className={styles.playerBox}>
                    <p className={styles.playerLabel}>Bot</p>
                    <div className={styles.iconContainer}>
                        {bot === "piedra" && <FaHandRock className={styles.icon} />}
                        {bot === "papel" && <FaHandPaper className={styles.icon} />}
                        {bot === "tijeras" && <FaHandScissors className={styles.icon} />}
                        {!bot && <span className={styles.placeholder}>?</span>}
                    </div>
                </div>
            </div>

            {/* BOTON JUGAR */}
            <button className={styles.btnAction} onClick={jugar}>
                Jugar 🎮
            </button>

            {/* MENSAJE DE RESULTADO */}
            {mensaje && <p className={styles.resultado}>{mensaje}</p>}
        </div>
    );
}

