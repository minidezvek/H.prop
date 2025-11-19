package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.ResourceNotFoundException;
import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.CalificacionExamenRepository;
import com.sistema.examenes.repositorios.CursoRepository;
import com.sistema.examenes.repositorios.UsuarioRepository;
import com.sistema.examenes.servicios.CoordinadorReporteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class CoordinadorReporteServiceImpl implements CoordinadorReporteService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private CalificacionExamenRepository calificacionRepository;

    @Autowired
    private CursoRepository cursoRepository;

    @Override
    public Map<String, Object> generarReporteAcademico(Long alumnoId) {
        Usuario alumno = usuarioRepository.findById(alumnoId)
                .orElseThrow(() -> new ResourceNotFoundException("Alumno no encontrado"));

        List<CalificacionExamen> calificaciones = calificacionRepository.findByAlumno(alumno);

        // Calcular promedio general
        double promedioGeneral = calificaciones.stream()
                .mapToDouble(c -> c.getPuntosObtenidos())
                .average()
                .orElse(0.0);

        // Cursos del alumno
        List<Curso> cursos = cursoRepository.findByAlumnosContaining(alumno);

        // 🔥 USAR HASHMAP EN LUGAR DE MAP.of()
        Map<String, Object> reporte = new HashMap<>();
        reporte.put("alumno", alumno.getNombre() + " " + alumno.getApellido());
        reporte.put("username", alumno.getUsername());
        reporte.put("promedioGeneral", promedioGeneral);
        reporte.put("totalExamenes", calificaciones.size());
        reporte.put("cursos", cursos.stream().map(Curso::getNombre).collect(Collectors.toList()));
        reporte.put("calificaciones", calificaciones);

        return reporte;
    }
}