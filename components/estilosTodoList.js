export const estilos = {

  contenedorPrincipal: "relative h-full flex flex-col gap-5",

  //Estilos formulario de ingreso de tareas
  section1: "h-auto bg-white py-30 pb-40 [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]",

  formularioContenedor: "w-full flex flex-col gap-5 p-4",

  label: "text-sm font-semibold text-gray-700 tracking-wide uppercase mb-1",
  
  input: "w-full px-4 py-3 border border-gray-200 rounded-xl shadow-sm bg-white/80 backdrop-blur-sm placeholder-gray-400 text-gray-800 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:bg-white",
  
  boton: "w-full py-3 px-6 mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-md hover:shadow-lg active:scale-[0.98] transition-all duration-150 ease-in-out text-center",

  // Estilos de las tareas renderizadas
  section2: "w-full h-fit max-w-6xl mx-auto px-4 py-8 antialiased text-gray-800",

  // Buscador
  buscadorContenedor: "relative mb-10 w-full max-w-sm shadow-sm rounded-xl",
  buscadorIcono: "pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3",
  buscadorInput: "block w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 focus:outline-none transition-all duration-200",
  
  // Estado Vacío
  estadoVacio: "text-center py-12 border-2 border-dashed border-gray-200 rounded-2xl text-gray-500 text-sm",
  
  // Grid y Tarjetas
  gridContenedor: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-start",
  tarjeta: (completada) => `group relative flex flex-col justify-between p-6 bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
    completada ? 'border-emerald-200 bg-emerald-50/20 shadow-sm' : 'border-gray-200 shadow-sm hover:border-indigo-200'
  }`,
  
  // Elementos internos de la Tarjeta
  tarjetaHeader: "flex items-start justify-between gap-4",
  tarjetaTitulo: (completada) => `text-base font-semibold leading-6 transition-all ${
    completada ? 'text-gray-400 line-through' : 'text-gray-900'
  }`,
  checkbox: "h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer transition-colors",
  tarjetaDescripcion: (completada) => `mt-2 text-sm leading-relaxed ${
    completada ? 'text-gray-400/80 line-through' : 'text-gray-600'
  }`,
  
  // Footer de la Tarjeta
  tarjetaFooter: "mt-6 pt-4 border-t border-gray-100 flex items-center justify-between",
  badgeEstado: (completada) => `text-xs font-medium px-2 py-1 rounded-md ${
    completada ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
  }`,
  btnBorrar: "inline-flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-red-600 transition-colors duration-200",

  //Mensaje si no hay tareas
  mensaje: "p-10 text-center text-white text-lg font-medium"
};