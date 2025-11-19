package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.servicios.AdminCursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminCursoServiceImpl implements AdminCursoService {

    @Autowired
    private CursoRepository cursoRepository;

    @Override
    public Curso crearCurso(Curso curso) {
        return cursoRepository.save(curso);
    }

    @Override
    public Curso actualizarCurso(Curso curso) {
        return cursoRepository.save(curso);
    }

    @Override
    public void eliminarCurso(Long cursoId) {
        cursoRepository.deleteById(cursoId);
    }

    @Override
    public List<Curso> listarTodosCursos() {
        return cursoRepository.findAll();
    }
}