package com.sistema.examenes.controladores.alumno;

import com.sistema.examenes.modelo.EntregaTarea;
import com.sistema.examenes.modelo.Tarea;
import com.sistema.examenes.servicios.EntregaTareaService;
import com.sistema.examenes.servicios.TareaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/alumno/tarea")
@PreAuthorize("hasRole('ALUMNO')")
@CrossOrigin(origins = "http://localhost:4200")
public class AlumnoTareaController {

    @Autowired
    private TareaService tareaService;

    @Autowired
    private EntregaTareaService entregaService;

    @GetMapping("/curso/{cursoId}")
    public List<Tarea> listarTareasPorCurso(@PathVariable Long cursoId) {
        return tareaService.obtenerTareasPorCurso(cursoId);
    }

    @PostMapping("/{tareaId}/entregar")
    public EntregaTarea entregarTarea(@PathVariable Long tareaId, @RequestBody EntregaTarea entrega) {
        entrega.getTarea().setTareaId(tareaId);
        return entregaService.entregarTarea(entrega);
    }
}