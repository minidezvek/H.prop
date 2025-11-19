package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.modelo.MallaCurricular;
import com.sistema.examenes.repositorios.MallaCurricularRepository;
import com.sistema.examenes.servicios.MallaCurricularService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Service
public class MallaCurricularServiceImpl implements MallaCurricularService {

    @Autowired
    private MallaCurricularRepository mallaRepository;

    // Directorio para guardar imágenes (ajusta según tu servidor)
    private static final String UPLOAD_DIR = "uploads/mallas/";

    @Override
    public MallaCurricular subirMalla(MallaCurricular malla) {
        // Si usas archivos, maneja la subida aquí
        // Por ahora, asumimos que urlImagen ya tiene la ruta
        return mallaRepository.save(malla);
    }

    @Override
    public List<MallaCurricular> listarMallas() {
        return mallaRepository.findAll();
    }

    @Override
    public void eliminarMalla(Long mallaId) {
        mallaRepository.deleteById(mallaId);
    }
}