"use client"
import { useEffect, useState } from "react";
import { nanoid } from "nanoid";
import { estilos } from "@/components/estilosTodoList";
import WidgetMenu from "@/components/WidgetMenu";
import { hsvaToHex } from '@uiw/color-convert';

export default function TodoListLocal() {
  // Estado para controlar si se muestra la nota de seguridad
  const [mostrarNota, setMostrarNota] = useState(false);

  // Medidas de la color wheel
  const [hsva, setHsva] = useState({ h: 214, s: 43, v: 90, a: 1 });

  // Estado del buscador
  const [busqueda, setBusqueda] = useState("");

  // Estado de las Tareas (Todo List)
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [listaTareas, setListaTareas] = useState([]);
  const [cargado, setCargado] = useState(false);

  // Logica del buscador
  const tareasFiltradas = listaTareas.filter((tarea) =>
    tarea.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  // Logica del LocalStorage

  // Efecto 1: Cargar tareas desde localStorage al iniciar la app
  useEffect(() => {
    try {
      const tareasGuardadas = localStorage.getItem("tareas");
      if (tareasGuardadas) {
        setListaTareas(JSON.parse(tareasGuardadas));
      }
    } catch (error) {
      console.error("Error al leer localStorage", error);
    } finally {
      setCargado(true);
    }
  }, []);

  // Efecto 2: Guardar tareas automáticamente cada vez que cambie la lista
  useEffect(() => {
    if (!cargado) return;
    localStorage.setItem("tareas", JSON.stringify(listaTareas));
  }, [listaTareas, cargado]);

  // Crea una nueva tarea y limpia los inputs
  function GuardarTarea() {
    if (titulo.trim() === "" || descripcion.trim() === "") return;

    const nuevaTarea = {
      id: nanoid(),
      titulo,
      descripcion,
      completada: false
    };

    setListaTareas((prev) => [...prev, nuevaTarea]);
    setTitulo("");
    setDescripcion("");
  }

  // Elimina una tarea mediante su ID
  function borrarTarea(id) {
    setListaTareas((prev) => prev.filter((t) => t.id !== id));
  }

  // Alterna el estado de completado (true/false) de una tarea
  function toggleCompletada(id) {
    setListaTareas((prev) =>
      prev.map((t) => t.id === id ? { ...t, completada: !t.completada } : t)
    );
  }

  return (
    <div className={estilos.contenedorPrincipal} style={{ backgroundColor: hsvaToHex(hsva) }}>

      {/* Barra de widgets */}
      <WidgetMenu hsva={hsva} setHsva={setHsva} />
      
      {/* Seccion de ingreso de tarea */}
      <section className={estilos.section1}>
        <div className={estilos.formularioContenedor}>
          <div className="flex flex-col">
            <label className={estilos.label}>Título de la tarea</label>
            <input
              value={titulo}
              type="text"
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej. Comprar café"
              className={estilos.input}
            />
          </div>

          <div className="flex flex-col">
            <label className={estilos.label}>Descripción</label>
            <textarea
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              placeholder="Detalla los puntos clave de la tarea..."
              className={`${estilos.input} min-h-[150px] resize-none`}
            />
          </div>
          
          <button onClick={GuardarTarea} className={estilos.boton}>
            Guardar Tarea
          </button>
        </div>
      </section>

      {/* Sección renderizado de tareas */}
      <section className={estilos.section2}>

        {/* Buscador */}
        <div className={estilos.buscadorContenedor}>
          <div className={estilos.buscadorIcono}>
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <input
            placeholder="Buscar tarea por título..."
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className={estilos.buscadorInput}
          />
        </div>

        {/* Ordenar las tareas */}
        <ul className={estilos.gridContenedor}>
          {tareasFiltradas.map((t) => {
            return (

              // Tarjeta de las tareas
              <li key={t.id} className={estilos.tarjeta(t.completada)}>
                
                <div className="flex-1">
                  <div className={estilos.tarjetaHeader}>
                    <h3 className={estilos.tarjetaTitulo(t.completada)}>{t.titulo}</h3>
                    <div className="flex items-center h-5">
                      <input
                        type="checkbox"
                        checked={t.completada}
                        onChange={() => toggleCompletada(t.id)}
                        className={estilos.checkbox}
                      />
                    </div>
                  </div>
                  <p className={estilos.tarjetaDescripcion(t.completada)}>{t.descripcion}</p>
                </div>

                {/* Marcar si la tarea esta completa */}
                <div className={estilos.tarjetaFooter}>
                  <span className={estilos.badgeEstado(t.completada)}>
                    {t.completada ? 'Completada' : 'Pendiente'}
                  </span>
                  
                  {/* Borrar una tarea */}
                  <button onClick={() => borrarTarea(t.id)} className={estilos.btnBorrar}>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                    </svg>
                    <span>Eliminar</span>
                  </button>
                </div>

              </li>
            );
          })}
        </ul>

        {/* Mensaje por si no hay tareas */}
        {listaTareas.length===0 && <p className={estilos.mensaje}>Ingrese una tarea para empezar</p>}
      </section>

      {/* Botón de flotante abajo a la derecha */}
      <div className="fixed bottom-5 right-5 z-50">
        <button 
          onClick={() => setMostrarNota(true)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-slate-950 font-bold text-lg shadow-lg hover:bg-amber-400 transition-transform active:scale-95 focus:outline-none"
          title="Nota de seguridad"
        >
          ⚠
        </button>
      </div>

      {/* Cartel Informativo (Modal) */}
      {mostrarNota && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl text-slate-200">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🔒</span>
              <h3 className="text-lg font-bold text-amber-400">Nota de uso y seguridad</h3>
            </div>
            
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              Esta aplicación es un <span className="text-slate-200 font-semibold">proyecto de demostración técnica</span>. 
              Los datos se guardan de forma local en tu navegador y no cuentan con cifrado ni almacenamiento en servidores seguros. 
              Por favor, evita registrar información altamente sensible o personal.
            </p>

            <button 
              onClick={() => setMostrarNota(false)}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium py-2 rounded-xl transition-colors text-sm"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
      
    </div> 
  );
}