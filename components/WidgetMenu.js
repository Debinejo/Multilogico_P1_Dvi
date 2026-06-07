import { useState } from "react"; 
import { useScrollDirection } from "@/hooks/useScrollDirection"; 
import Clima from "./Clima";
import Calculadora from "./Calculadora";
import Juego from "./Juego";
import Reloj from "./Reloj";
import FraseAleatoria from "./FraseAleatoria";
import Wheel from '@uiw/react-color-wheel';

const estilos = {
  menuContenedor: "w-full fixed top-0 left-0 z-50 text-white pb-1 bg-slate-900 pointer-events-auto transition-transform",
  seccionInfo: "ml-2 mt-1",
  barraBotones: "flex ml-2 gap-3 justify-start items-center py-1 mt-1",
  botonWidget: "list-none border-2 rounded-lg select-none text-center truncate max-w-full text-xs px-2 py-1 sm:text-sm sm:md:text-md group-open:text-green-300 group-open:border-green-300 group-open:bg-green-300/10 cursor-pointer",
  dropdownContenedor: "absolute left-0 mt-5 w-screen flex justify-center",
  dropdownColorWheel: "absolute left-0 mt-5 w-screen flex justify-center z-50 text-black",
  colorWheelTarjeta: "flex flex-col gap-3 items-center font-semibold bg-white rounded-xl p-4 shadow-md mb-4",
  colorWheelLabel: "font-medium",
  btnBloqueo: "p-2 bg-slate-800 hover:bg-slate-700 active:scale-95 transition-all rounded-lg text-sm flex items-center justify-center border border-slate-700"
};

export default function WidgetMenu({ hsva, setHsva }) {
  const scrollDirection = useScrollDirection();
  const [isLocked, setIsLocked] = useState(false);

  const claseTransformacion = isLocked 
    ? "translate-y-0" 
    : (scrollDirection === "down" ? "-translate-y-14" : "translate-y-0");

  return (
    <div className={`${estilos.menuContenedor} ${claseTransformacion}`}>
      
      {/* Hora y la frase reflexiva */}
      <div className={estilos.seccionInfo}>
        {!isLocked && (
          <>
            <Reloj />
            <br />
            <FraseAleatoria />
          </>
        )}
      </div>

      <div className={estilos.barraBotones}>
        
        {/* CALCULADORA */}
        <details className="group">
          <summary className={estilos.botonWidget}>Calculadora</summary>
          <div className={estilos.dropdownContenedor}>
            <Calculadora/>
          </div>
        </details>

        {/* JUEGO */}
        <details className="group">
          <summary className={estilos.botonWidget}>Juego</summary>
          <div className={estilos.dropdownContenedor}>
            <Juego/>
          </div>
        </details>

        {/* CLIMA */}
        <details className="group">
          <summary className={estilos.botonWidget}>Clima</summary>
          <div className={estilos.dropdownContenedor}>
            <Clima/>
          </div>
        </details>

        {/* FONDO (COLOR WHEEL) */}
        <details className="group">
          <summary className={estilos.botonWidget}>Fondo</summary>
          <div className={estilos.dropdownColorWheel}>
            <div className={estilos.colorWheelTarjeta}>
              <label className={estilos.colorWheelLabel}>Fondo de las tareas:</label>
              <Wheel color={hsva} onChange={(color) => setHsva({ ...hsva, ...color.hsva })} />
            </div>
          </div>
        </details>

        {/* BOTÓN BLOQUEO */}
        <button 
          onClick={() => setIsLocked(!isLocked)}
          className={estilos.btnBloqueo}
          title={isLocked ? "Desbloquear barra" : "Bloquear barra"}
        >
          {isLocked ? "🔒" : "🔓"}
        </button>
      </div>

    </div>
  );
}