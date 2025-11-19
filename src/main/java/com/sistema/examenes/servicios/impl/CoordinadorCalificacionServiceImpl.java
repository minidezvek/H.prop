package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.ResourceNotFoundException;
import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.repositorios.CalificacionExamenRepository;
import com.sistema.examenes.servicios.CoordinadorCalificacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CoordinadorCalificacionServiceImpl implements CoordinadorCalificacionService {

    @Autowired
    private CalificacionExamenRepository calificacionRepository;

    @Override
    public CalificacionExamen corregirCalificacion(Long calificacionId, Double nuevaCalificacion) {
        CalificacionExamen calificacion = calificacionRepository.findById(calificacionId)
                .orElseThrow(() -> new ResourceNotFoundException("Calificación no encontrada"));

        calificacion.setPuntosObtenidos(nuevaCalificacion);
        return calificacionRepository.save(calificacion);
    }
}