package com.sistema.examenes.servicios.impl;

import com.sistema.examenes.excepciones.UsuarioFoundException;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.modelo.UsuarioRol;
import com.sistema.examenes.repositorios.UsuarioRepository;
import com.sistema.examenes.servicios.AdminUsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
public class AdminUsuarioServiceImpl implements AdminUsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Override
    @Transactional
    public Usuario crearUsuario(Usuario usuario, Set<UsuarioRol> roles) throws UsuarioFoundException {
        if (usuarioRepository.existsByUsername(usuario.getUsername())) {
            throw new UsuarioFoundException("El nombre de usuario ya está en uso");
        }
        usuario.getUsuarioRoles().addAll(roles);
        return usuarioRepository.save(usuario);
    }

    @Override
    public Usuario actualizarUsuario(Usuario usuario) {
        return usuarioRepository.save(usuario);
    }

    @Override
    public void eliminarUsuario(Long usuarioId) {
        usuarioRepository.deleteById(usuarioId);
    }

    @Override
    public List<Usuario> listarTodosUsuarios() {
        return usuarioRepository.findAll();
    }

    @Override
    @Transactional
    public Usuario asignarRoles(Long usuarioId, Set<UsuarioRol> roles) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        usuario.getUsuarioRoles().clear();
        usuario.getUsuarioRoles().addAll(roles);
        return usuarioRepository.save(usuario);
    }
}