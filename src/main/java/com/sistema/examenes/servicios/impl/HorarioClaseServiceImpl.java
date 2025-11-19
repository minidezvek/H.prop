package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.ResourceNotFoundException;
import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.HorarioClase;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.repositorios.HorarioClaseRepository;
import com.sistema.examenes.servicios.HorarioClaseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class HorarioClaseServiceImpl implements HorarioClaseService {

    @Autowired
    private HorarioClaseRepository horarioRepository;

    @Autowired
    private CursoRepository cursoRepository;

    @Override
    public HorarioClase crearHorario(HorarioClase horario) {
        Curso curso = cursoRepository.findById(horario.getCurso().getCursoId())
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado"));
        horario.setCurso(curso);
        return horarioRepository.save(horario);
    }

    @Override
    public List<HorarioClase> obtenerHorariosPorCurso(Long cursoId) {
        Curso curso = cursoRepository.findById(cursoId)
                .orElseThrow(() -> new ResourceNotFoundException("Curso no encontrado"));
        return horarioRepository.findByCurso(curso);
    }
}