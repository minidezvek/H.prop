package com.sistema.examenes.controladores.admin;

import com.sistema.examenes.modelo.MallaCurricular;
import com.sistema.examenes.servicios.MallaCurricularService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/admin/malla")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200")
public class MallaCurricularController {

    @Autowired
    private MallaCurricularService mallaService;

    @PostMapping("/")
    public ResponseEntity<MallaCurricular> subirMalla(@RequestBody MallaCurricular malla) {
        return ResponseEntity.status(201).body(mallaService.subirMalla(malla));
    }

    @GetMapping("/")
    public ResponseEntity<List<MallaCurricular>> listarMallas() {
        return ResponseEntity.ok(mallaService.listarMallas());
    }

    @DeleteMapping("/{mallaId}")
    public ResponseEntity<Void> eliminarMalla(@PathVariable Long mallaId) {
        mallaService.eliminarMalla(mallaId);
        return ResponseEntity.noContent().build();
    }
}