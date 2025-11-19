package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.CalificacionExamenRepository;
import com.sistema.examenes.servicios.CalificacionExamenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CalificacionExamenServiceImpl implements CalificacionExamenService {

    @Autowired
    private CalificacionExamenRepository calificacionRepository;

    @Override
    public List<CalificacionExamen> obtenerCalificacionesPorAlumno(Usuario alumno) {
        return calificacionRepository.findByAlumno(alumno);
    }

    @Override
    public CalificacionExamen guardarCalificacion(CalificacionExamen calificacion) {
        return calificacionRepository.save(calificacion);
    }
}