package com.sistema.examenes.controladores.profesor;

import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.repositorios.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/profesor/curso")
@PreAuthorize("hasRole('PROFESOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class ProfesorCursoController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @GetMapping("/{cursoId}/alumnos")
    public List<Usuario> listarAlumnosPorCurso(@PathVariable Long cursoId) {
        return usuarioRepository.findAlumnosByCursoId(cursoId);
    }
}