package com.sistema.examenes.controladores.profesor;

import com.sistema.examenes.modelo.Tarea;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.servicios.ProfesorTareaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/profesor/tarea")
@PreAuthorize("hasRole('PROFESOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class ProfesorTareaController {

    @Autowired
    private ProfesorTareaService tareaService;

    @PostMapping("/")
    public Tarea crearTarea(@RequestBody Tarea tarea) {
        return tareaService.crearTarea(tarea);
    }

    @PutMapping("/")
    public Tarea actualizarTarea(@RequestBody Tarea tarea) {
        return tareaService.actualizarTarea(tarea);
    }

    @DeleteMapping("/{tareaId}")
    public void eliminarTarea(@PathVariable Long tareaId) {
        tareaService.eliminarTarea(tareaId);
    }

    @GetMapping("/")
    public List<Tarea> listarTareas(Principal principal) {
        Usuario profesor = (Usuario) principal;
        return tareaService.obtenerTareasPorProfesor(profesor);
    }
}