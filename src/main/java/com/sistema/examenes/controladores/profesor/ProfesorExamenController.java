package com.sistema.examenes.controladores.profesor;

import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.servicios.ProfesorExamenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/profesor/examen")
@PreAuthorize("hasRole('PROFESOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class ProfesorExamenController {

    @Autowired
    private ProfesorExamenService examenService;

    @PostMapping("/")
    public Examen crearExamen(@RequestBody Examen examen, Principal principal) {
        Usuario profesor = (Usuario) principal;
        return examenService.crearExamen(examen, profesor);
    }

    @PutMapping("/")
    public Examen actualizarExamen(@RequestBody Examen examen) {
        return examenService.actualizarExamen(examen);
    }

    @DeleteMapping("/{examenId}")
    public void eliminarExamen(@PathVariable Long examenId) {
        examenService.eliminarExamen(examenId);
    }

    @GetMapping("/")
    public List<Examen> listarExamenes(Principal principal) {
        Usuario profesor = (Usuario) principal;
        return examenService.obtenerExamenesPorProfesor(profesor);
    }
}