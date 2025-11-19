package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Usuario;
import java.util.List;

public interface CalificacionExamenService {
    List<CalificacionExamen> obtenerCalificacionesPorAlumno(Usuario alumno);
    CalificacionExamen guardarCalificacion(CalificacionExamen calificacion);
}