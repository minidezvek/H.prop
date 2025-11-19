package com.sistema.examenes.controladores.alumno;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Pregunta;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.servicios.CalificacionExamenService;
import com.sistema.examenes.servicios.ExamenService;
import com.sistema.examenes.servicios.PreguntaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/alumno/examen")
@PreAuthorize("hasRole('ALUMNO')")
@CrossOrigin(origins = "http://localhost:4200")
public class AlumnoExamenController {

    @Autowired
    private ExamenService examenService;

    @Autowired
    private PreguntaService preguntaService;

    @Autowired
    private CalificacionExamenService calificacionService;

    @GetMapping("/activo")
    public List<Examen> listarExamenesActivos() {
        return new ArrayList<>(examenService.obtenerExamenesActivos());
    }

    @PostMapping("/{examenId}/iniciar")
    public List<Pregunta> iniciarExamen(@PathVariable Long examenId) {
        // Aquí podrías registrar el inicio del examen
        Set<Pregunta> preguntasSet = preguntaService.obtenerPreguntasDelExamen(examenId);
        return new ArrayList<>(preguntasSet); // 🔥 Convierte Set a List
    }

    @PostMapping("/calificar")
    public CalificacionExamen calificarExamen(@RequestBody List<Pregunta> preguntas, Principal principal) {
        // Evaluar examen
        Map<String, Object> resultado = preguntaService.evaluarExamen(preguntas);

        // Guardar calificación
        CalificacionExamen calificacion = new CalificacionExamen();
        calificacion.setAlumno((Usuario) principal);
        calificacion.setExamen(preguntas.get(0).getExamen());
        calificacion.setPuntosObtenidos((Double) resultado.get("puntosObtenidos"));
        calificacion.setFechaRendicion(LocalDateTime.now());

        return calificacionService.guardarCalificacion(calificacion);
    }
}