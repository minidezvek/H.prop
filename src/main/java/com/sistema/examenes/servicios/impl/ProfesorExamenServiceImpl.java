package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.ResourceNotFoundException;
import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.repositorios.ExamenRepository;
import com.sistema.examenes.servicios.ProfesorExamenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProfesorExamenServiceImpl implements ProfesorExamenService {

    @Autowired
    private ExamenRepository examenRepository;

    @Autowired
    private CursoRepository cursoRepository;

    @Override
    public Examen crearExamen(Examen examen, Usuario profesor) {
        // Validar que el curso exista
        Curso curso = cursoRepository.findById(examen.getCurso().getCursoId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado"));

        // Validar que el profesor sea el dueño del curso
        if (!curso.getProfesor().getId().equals(profesor.getId())) {
            throw new RuntimeException("No tienes permiso para crear exámenes en este curso");
        }

        // Asignar el curso al examen
        examen.setCurso(curso);

        return examenRepository.save(examen);
    }

    @Override
    public Examen actualizarExamen(Examen examen) {
        return examenRepository.save(examen);
    }

    @Override
    public void eliminarExamen(Long examenId) {
        examenRepository.deleteById(examenId);
    }

    @Override
    public List<Examen> obtenerExamenesPorProfesor(Usuario profesor) {
        return examenRepository.findByCursoProfesor(profesor);
    }
}