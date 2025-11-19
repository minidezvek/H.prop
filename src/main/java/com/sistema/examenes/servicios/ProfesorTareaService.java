package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.Tarea;
import com.sistema.examenes.modelo.Usuario;

import java.util.List;

public interface ProfesorTareaService {
    Tarea crearTarea(Tarea tarea);
    Tarea actualizarTarea(Tarea tarea);
    void eliminarTarea(Long tareaId);
    List<Tarea> obtenerTareasPorProfesor(Usuario profesor);
}