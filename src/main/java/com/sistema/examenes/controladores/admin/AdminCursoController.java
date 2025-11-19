package com.sistema.examenes.controladores.admin;

import com.sistema.examenes.modelo.Curso;
import com.sistema.examenes.servicios.AdminCursoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin/curso")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminCursoController {

    @Autowired
    private AdminCursoService cursoService;

    @PostMapping("/")
    public ResponseEntity<Curso> crearCurso(@RequestBody Curso curso) {
        return ResponseEntity.status(201).body(cursoService.crearCurso(curso));
    }

    @PutMapping("/")
    public ResponseEntity<Curso> actualizarCurso(@RequestBody Curso curso) {
        return ResponseEntity.ok(cursoService.actualizarCurso(curso));
    }

    @DeleteMapping("/{cursoId}")
    public ResponseEntity<Void> eliminarCurso(@PathVariable Long cursoId) {
        cursoService.eliminarCurso(cursoId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/")
    public ResponseEntity<List<Curso>> listarCursos() {
        return ResponseEntity.ok(cursoService.listarTodosCursos());
    }
}