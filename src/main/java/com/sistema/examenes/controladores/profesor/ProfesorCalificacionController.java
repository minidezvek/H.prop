package com.sistema.examenes.controladores.profesor;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.servicios.ProfesorCalificacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/profesor/calificacion")
@PreAuthorize("hasRole('PROFESOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class ProfesorCalificacionController {

    @Autowired
    private ProfesorCalificacionService calificacionService;

    @PutMapping("/examen")
    public CalificacionExamen calificarExamen(@RequestBody CalificacionExamen calificacion) {
        return calificacionService.calificarExamen(calificacion);
    }
}