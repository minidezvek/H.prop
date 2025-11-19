package com.sistema.examenes.controladores.coordinador;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.servicios.CoordinadorCalificacionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/coordinador/calificacion")
@PreAuthorize("hasRole('COORDINADOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class CoordinadorCalificacionController {

    @Autowired
    private CoordinadorCalificacionService calificacionService;

    @PutMapping("/examen/{calificacionId}")
    public CalificacionExamen corregirCalificacion(
            @PathVariable Long calificacionId,
            @RequestParam Double nuevaCalificacion) {
        return calificacionService.corregirCalificacion(calificacionId, nuevaCalificacion);
    }
}