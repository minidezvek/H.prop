package com.sistema.examenes.controladores.alumno;

import com.sistema.examenes.modelo.CalificacionExamen;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.servicios.CalificacionExamenService;
import com.sistema.examenes.servicios.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/alumno/calificacion")
@PreAuthorize("hasRole('ALUMNO')")
@CrossOrigin(origins = "http://localhost:4200")
public class AlumnoCalificacionController {

    @Autowired
    private CalificacionExamenService calificacionService;

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("/examen")
    public List<CalificacionExamen> verCalificaciones(Principal principal) {
        String username = principal.getName();
        Usuario usuario = usuarioService.obtenerUsuario(username);
        return calificacionService.obtenerCalificacionesPorAlumno(usuario);
    }
}