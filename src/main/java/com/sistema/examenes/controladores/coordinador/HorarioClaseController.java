package com.sistema.examenes.controladores.coordinador;

import com.sistema.examenes.modelo.HorarioClase;
import com.sistema.examenes.servicios.HorarioClaseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/coordinador/horario")
@PreAuthorize("hasRole('COORDINADOR')")
@CrossOrigin(origins = "http://localhost:4200")
public class HorarioClaseController {

    @Autowired
    private HorarioClaseService horarioService;

    @PostMapping("/")
    public HorarioClase crearHorario(@RequestBody HorarioClase horario) {
        return horarioService.crearHorario(horario);
    }

    @GetMapping("/curso/{cursoId}")
    public List<HorarioClase> obtenerHorarios(@PathVariable Long cursoId) {
        return horarioService.obtenerHorariosPorCurso(cursoId);
    }
}