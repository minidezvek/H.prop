package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Tarea;
import java.util.List;

public interface TareaService {
    Tarea crearTarea(Tarea tarea);
    Tarea actualizarTarea(Tarea tarea);
    void eliminarTarea(Long tareaId);
    List<Tarea> obtenerTareasPorCurso(Long cursoId);
}