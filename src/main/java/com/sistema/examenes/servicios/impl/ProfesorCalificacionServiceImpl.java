package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.repositorios.CalificacionExamenRepository;
import com.sistema.examenes.servicios.ProfesorCalificacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProfesorCalificacionServiceImpl implements ProfesorCalificacionService {

    @Autowired
    private CalificacionExamenRepository calificacionRepository;

    @Override
    public CalificacionExamen calificarExamen(CalificacionExamen calificacion) {
        return calificacionRepository.save(calificacion);
    }
}