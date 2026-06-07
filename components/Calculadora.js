"use client";
import { useState } from "react";
import Mexp from "math-expression-evaluator";

const estilos = {
  contenedor: "w-3xs max-w-md bg-slate-900 p-6 rounded-3xl shadow-2xl border border-slate-800 font-sans",
  pantallaSeccion: "bg-slate-950 p-5 rounded-2xl mb-5 text-right flex flex-col justify-center min-h-[100px] shadow-inner",
  pantallaTextoFormula: "text-white/80 font-semibold tracking-wider truncate text-xl sm:text-2xl mb-1",
  pantallaTextoResultado: "text-white font-semibold tracking-wider truncate text-3xl sm:text-4xl",
  cuadricula: "grid grid-cols-4 gap-3 sm:gap-4",
  btnBase: "w-full aspect-square rounded-2xl font-medium text-lg sm:text-xl flex items-center justify-center transition-all duration-150 active:scale-95 focus:outline-none shadow-md",
  btnNumero: "bg-slate-800 text-slate-200 hover:bg-slate-700",
  btnOperador: "bg-indigo-600 text-white hover:bg-indigo-500 font-semibold",
  btnAccion: "bg-rose-500 text-white hover:bg-rose-400 font-semibold",
  btnLimpiar: "w-full h-full rounded-2xl font-medium text-lg sm:text-xl flex items-center justify-center transition-all duration-150 active:scale-95 focus:outline-none shadow-md col-span-2 bg-rose-500 text-white hover:bg-rose-400 font-semibold",
  btnCero: "w-full h-full rounded-2xl font-medium text-lg sm:text-xl flex items-center justify-center transition-all duration-150 active:scale-95 focus:outline-none shadow-md col-span-2 bg-slate-800 text-slate-200 hover:bg-slate-700",
  btnIgual: "w-full h-full rounded-2xl font-semibold text-lg sm:text-xl flex items-center justify-center transition-all duration-150 active:scale-95 focus:outline-none shadow-lg shadow-emerald-500/20 bg-emerald-500 text-white hover:bg-emerald-400 row-span-2",
};

export default function Calculadora() {
  const [formula, setFormula] = useState("");
  const [resultado, setResultado] = useState("0");

  const agregar = (valor) => {
    if (formula === "" && ["*", "/", "+"].includes(valor)) return;
    setFormula((prev) => prev + valor);
  };

  const limpiar = () => {
    setFormula("");
    setResultado("0");
  };

  const obtenerResultado = () => {
    if (!formula) return;
    try {
      const mexp = new Mexp();
      const operacionMatematica = mexp.eval(formula);
      setResultado(Number(operacionMatematica).toLocaleString("es-ES", { maximumFractionDigits: 4 }));
      setFormula("");
    } catch {
      setResultado("Error");
      setFormula("");
    }
  };

  return (
    <div className={estilos.contenedor}>
      {/* Pantalla Unificada */}
      <div className={estilos.pantallaSeccion}>
        <div className={estilos.pantallaTextoFormula}>{formula}</div>
        <div className={estilos.pantallaTextoResultado}>{formula ? "" : resultado}</div>
      </div>

      {/* Teclado */}
      <div className={estilos.cuadricula}>
        {/* Fila 1 */}
        <button onClick={limpiar} className={estilos.btnLimpiar}>
          AC
        </button>
        <button onClick={() => agregar("/")} className={`${estilos.btnBase} ${estilos.btnOperador}`}>÷</button>
        <button onClick={() => agregar("*")} className={`${estilos.btnBase} ${estilos.btnOperador}`}>×</button>

        {/* Fila 2 */}
        <button onClick={() => agregar("7")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>7</button>
        <button onClick={() => agregar("8")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>8</button>
        <button onClick={() => agregar("9")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>9</button>
        <button onClick={() => agregar("-")} className={`${estilos.btnBase} ${estilos.btnOperadorResize} ${estilos.btnOperador}`}>-</button>

        {/* Fila 3 */}
        <button onClick={() => agregar("4")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>4</button>
        <button onClick={() => agregar("5")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>5</button>
        <button onClick={() => agregar("6")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>6</button>
        <button onClick={() => agregar("+")} className={`${estilos.btnBase} ${estilos.btnOperador}`}>+</button>

        {/* Fila 4 */}
        <button onClick={() => agregar("1")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>1</button>
        <button onClick={() => agregar("2")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>2</button>
        <button onClick={() => agregar("3")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>3</button>
        
        <button onClick={obtenerResultado} className={estilos.btnIgual}>
          =
        </button>

        {/* Fila 5 */}
        <button onClick={() => agregar("0")} className={estilos.btnCero}>0</button>
        <button onClick={() => agregar(".")} className={`${estilos.btnBase} ${estilos.btnNumero}`}>.</button>
      </div>
    </div>
  );
}