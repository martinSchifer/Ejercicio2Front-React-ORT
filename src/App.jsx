import { useState, useEffect} from 'react'
import './App.css'
import TareaItem from './components/TareaItem';

function App() {
  const apiURL ="http://localhost:3000/tasks";

  const [tareas, setTareas] = useState([]);
  const [nombreNuevaTarea, setNombreNuevaTarea] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const [modoOscuro, setModoOscuro] = useState(() => {
    return localStorage.getItem("modoOscuro") === "true";
  })

  useEffect (() =>{
    localStorage.setItem("modoOscuro", modoOscuro)
  }, [modoOscuro])

  useEffect (() =>{

    setCargando(true);
    setError(null);

    fetch(apiURL)
      .then((response) => {
        if(!response.ok){
          throw new Error("Error al cargar las tareas");
        }
        return response.json();
      })
      .then((tareas) => setTareas(tareas))
      .catch((error) => setError(error.message))
      .finally(() => setCargando(false))
  }, []);

  function añadirTarea(e){
    e.preventDefault();

    if(nombreNuevaTarea.trim() === "") return;

    fetch(apiURL, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        nombre: nombreNuevaTarea
      })
    })
      .then((response) => {
        if(!response.ok) {
          throw new Error("Error al intentar crear la tarea");
        }
        return response.json();
      })
      .then((tareaCreada) => {
        setTareas([...tareas, tareaCreada])
        setNombreNuevaTarea("");
      })
      .catch((err) => {
        setError(err.message);
        alert(`Hubo un error: ${err.message}`);
        setTimeout(() => setError(null), 5000);
      });
  }

  function cambiarEstadoTarea(id){
    const tareaACambiar = tareas.find((t) => t.id === id);

    fetch(`${apiURL}/${id}`, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        completada: !tareaACambiar.completada
      })
    })
      .then((response) => {
        if(!response.ok) {
          throw new Error("Error al intentar cambiar el estado de la tarea");
        }
        return response.json();
      })
      .then((tareaActualizada) => setTareas(tareas.map((t) => t.id === tareaActualizada.id ? tareaActualizada : t)))
      .catch((err) => {
        setError(err.message);
        alert(`Hubo un error: ${err.message}`);
        setTimeout(() => setError(null), 5000);
      });
  }

  function eliminarTarea(id){
    if(!window.confirm("¿Estás seguro de que quieres eliminar esta tarea?")){
      return
    }

    fetch(`${apiURL}/${id}`, {
      method: "DELETE"})
      
      .then((response) => {
        if(!response.ok) {
          throw new Error("Error al intentar eliminar la tarea");
        }
        return response.json();
      })
      .then(() => {
        setTareas(tareas.filter((t) => t.id !== id));
      })
      .catch((err) => {
        setError(err.message);
        alert(`Hubo un error: ${err.message}`);
        setTimeout(() => setError(null), 5000);
      });
  }

  if(cargando){
    return <h1 className='pantallaDeCarga'>Cargando tareas...</h1>
  }

  return (
    <div className={modoOscuro ? "oscuro" : "claro"}>

      <button className={modoOscuro ? "btnClaro" : "btnOscuro"} onClick={() => setModoOscuro(!modoOscuro)}>{modoOscuro ? "modo claro ☀️" : "modo oscuro 🌕"}</button>

      <h1>Lista de tareas por hacer!</h1>

      {error ?
        <div className='alertError'>
          <span><strong>Error:</strong> {error}</span>
          <button className='btnEliminar' onClick={() => setError(null)}>X</button>
        </div>
        : null
      }

      <form onSubmit={añadirTarea}>
        <input type="text" value={nombreNuevaTarea} onChange={(e) => setNombreNuevaTarea(e.target.value)} placeholder='Añadir tarea...'/>
        <button type='submit'>Añadir Tarea</button>
      </form>

      <ul>
        {
          tareas.map((tarea) => (
            <TareaItem key={tarea.id} tarea={tarea} cambiarEstadoTarea={cambiarEstadoTarea} eliminarTarea={eliminarTarea}/>
          ))
        }
      </ul>
    </div>
  )

}

export default App
