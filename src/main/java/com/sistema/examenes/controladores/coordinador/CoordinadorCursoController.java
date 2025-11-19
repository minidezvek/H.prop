package com.sistema.examenes.controladores.coordinador;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.servicios.CoordinadorCursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/coordinador/curso")
@PreAuthorize("hasRole('COORDINADOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class CoordinadorCursoController {

    @Autowired
    private CoordinadorCursoService cursoService;

    @PostMapping("/asignar-profesor")
    public Curso asignarProfesor(@RequestParam Long cursoId, @RequestParam Long profesorId) {
        return cursoService.asignarProfesorACurso(cursoId, profesorId);
    }
}