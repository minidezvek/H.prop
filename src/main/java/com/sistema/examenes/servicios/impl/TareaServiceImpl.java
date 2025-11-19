package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.Tarea;
import com.sistema.examenes.repositorios.TareaRepository;
import com.sistema.examenes.servicios.TareaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TareaServiceImpl implements TareaService {

    @Autowired
    private TareaRepository tareaRepository;

    @Override
    public Tarea crearTarea(Tarea tarea) {
        return tareaRepository.save(tarea);
    }

    @Override
    public Tarea actualizarTarea(Tarea tarea) {
        return tareaRepository.save(tarea);
    }

    @Override
    public void eliminarTarea(Long tareaId) {
        tareaRepository.deleteById(tareaId);
    }

    @Override
    public List<Tarea> obtenerTareasPorCurso(Long cursoId) {
        return tareaRepository.findByCursoCursoId(cursoId);
    }
}