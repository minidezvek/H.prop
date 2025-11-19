package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.servicios.CursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CursoServiceImpl implements CursoService {

    @Autowired
    private CursoRepository cursoRepository;

    @Override
    public List<Curso> obtenerCursosPorAlumno(Usuario alumno) {
        return cursoRepository.findByAlumnosContaining(alumno);
    }
}