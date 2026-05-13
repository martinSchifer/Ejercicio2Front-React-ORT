import '../App.css'

function TareaItem({tarea, cambiarEstadoTarea, eliminarTarea}) {

    return(
        <li className='tarea'>
            <label className='contenido'>
                <input
                    className='checkbox'
                    type="checkbox"
                    checked={tarea.completada}
                    onChange={()=>cambiarEstadoTarea(tarea.id)}
                />
                <span className={tarea.completada ? "tachado texto" : "texto"}>{tarea.nombre}</span>
            </label>
            <button aria-label='eliminar tarea' className="btnEliminar" onClick={()=>eliminarTarea(tarea.id)}>X</button>
        </li>
    )
}

export default TareaItem