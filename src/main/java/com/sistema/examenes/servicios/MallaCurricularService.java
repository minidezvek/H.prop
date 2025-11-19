package com.sistema.examenes.servicios;

import com.sistema.examenes.modelo.MallaCurricular;
import java.util.List;

public interface MallaCurricularService {
    MallaCurricular subirMalla(MallaCurricular malla);
    List<MallaCurricular> listarMallas();
    void eliminarMalla(Long mallaId);
}