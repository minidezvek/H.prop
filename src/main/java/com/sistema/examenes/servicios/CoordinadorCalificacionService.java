package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.CalificacionExamen;

public interface CoordinadorCalificacionService {
    CalificacionExamen corregirCalificacion(Long calificacionId, Double nuevaCalificacion);
}