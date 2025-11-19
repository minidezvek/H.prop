package com.sistema.examenes.repositorios;

import com.sistema.examenes.modelo.Categoria;
import com.sistema.examenes.modelo.Examen;
import com.sistema.examenes.modelo.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ExamenRepository extends JpaRepository<Examen, Long> {

    List<Examen> findByCategoria(Categoria categoria);
    List<Examen> findByActivo(boolean estado);
    List<Examen> findByCategoriaAndActivo(Categoria categoria, boolean estado);

    // 🔥 NUEVO: Buscar exámenes por profesor
    List<Examen> findByCursoProfesor(Usuario profesor);

    // Opcional: Si necesitas exámenes con categoría cargada
    @Query("SELECT e FROM Examen e LEFT JOIN FETCH e.categoria WHERE e.activo = :activo")
    List<Examen> findActivosWithCategoria(@Param("activo") boolean activo);
}