package com.sistema.examenes.controladores.coordinador;

import com.sistema.examenes.servicios.CoordinadorReporteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/coordinador/reporte")
@PreAuthorize("hasRole('COORDINADOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class CoordinadorReporteController {

    @Autowired
    private CoordinadorReporteService reporteService;

    @GetMapping("/academico/{alumnoId}")
    public Map<String, Object> generarReporteAcademico(@PathVariable Long alumnoId) {
        return reporteService.generarReporteAcademico(alumnoId);
    }
}