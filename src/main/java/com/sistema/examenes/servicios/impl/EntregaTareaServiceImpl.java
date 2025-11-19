package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.EntregaTarea;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.EntregaTareaRepository;
import com.sistema.examenes.servicios.EntregaTareaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class EntregaTareaServiceImpl implements EntregaTareaService {

    @Autowired
    private EntregaTareaRepository entregaTareaRepository;

    @Override
    public List<EntregaTarea> obtenerEntregasPorAlumno(Usuario alumno) {
        return entregaTareaRepository.findByAlumno(alumno);
    }

    @Override
    public EntregaTarea entregarTarea(EntregaTarea entrega) {
        entrega.setFechaEntrega(LocalDateTime.now());
        return entregaTareaRepository.save(entrega);
    }
}