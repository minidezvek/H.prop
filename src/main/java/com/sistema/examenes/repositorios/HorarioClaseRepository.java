package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.HorarioClase;
import com.sistema.examenes.modelo.Curso;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HorarioClaseRepository extends JpaRepository<HorarioClase, Long> {
    List<HorarioClase> findByCurso(Curso curso);
}