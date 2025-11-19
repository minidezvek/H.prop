package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Tarea;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.repositorios.TareaRepository;
import com.sistema.examenes.servicios.ProfesorTareaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProfesorTareaServiceImpl implements ProfesorTareaService {

    @Autowired
    private TareaRepository tareaRepository;

    @Autowired
    private CursoRepository cursoRepository;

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
    public List<Tarea> obtenerTareasPorProfesor(Usuario profesor) {
        List<Curso> cursos = cursoRepository.findByProfesor(profesor);
        return cursos.stream()
                .flatMap(curso -> tareaRepository.findByCursoCursoId(curso.getCursoId()).stream())
                .collect(Collectors.toList());
    }
}