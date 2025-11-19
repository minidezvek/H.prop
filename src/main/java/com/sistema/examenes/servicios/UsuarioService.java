package com.sistema.examenes.servicios;

import com.sistema.examenes.excepciones.UsuarioFoundException;
import com.sistema.examenes.modelo.Usuario;
import com.sistema.examenes.modelo.UsuarioRol;
import java.util.Set;

public interface UsuarioService {

    Usuario guardarUsuario(Usuario usuario, Set<UsuarioRol> usuarioRoles) throws UsuarioFoundException;

    Usuario obtenerUsuario(String username);

    void eliminarUsuario(Long usuarioId);
}