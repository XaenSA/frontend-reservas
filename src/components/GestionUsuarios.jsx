import { useState, useEffect } from 'react';

/**
 * Componente principal para la gestión de Usuarios.
 * Ahora CONECTADO REALMENTE a Spring Boot y MySQL.
 */
export default function GestionUsuarios() {
  // ==========================================
  // ESTADOS (State)
  // ==========================================
  
  // Empezamos con un arreglo vacío, porque los datos vendrán de la BD
  const [usuarios, setUsuarios] = useState([]);

  const [nuevoUsuario, setNuevoUsuario] = useState({
    nombre: '',
    correo: '',
    rol: ''
  });

  // ==========================================
  // CONEXIÓN CON EL BACKEND (API REST)
  // ==========================================

  // 1. CARGAR DATOS AL INICIAR (GET)
  useEffect(() => {
    fetch('http://localhost:8080/api/usuarios')
      .then(respuesta => respuesta.json())
      .then(datos => setUsuarios(datos))
      .catch(error => console.error("Error al cargar de BD:", error));
  }, []);

  // ==========================================
  // MÉTODOS Y EVENTOS
  // ==========================================

  const manejarCambio = (e) => {
    setNuevoUsuario({
      ...nuevoUsuario,
      [e.target.name]: e.target.value
    });
  };

  // 2. GUARDAR EN LA BASE DE DATOS (POST)
  const guardarUsuario = async (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    try {
      // Le enviamos el usuario a Spring Boot
      const respuesta = await fetch('http://localhost:8080/api/usuarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevoUsuario) // Convertimos el objeto a texto JSON
      });

      if (respuesta.ok) {
        // Si Java lo guardó bien, nos devuelve el usuario ya con su ID de MySQL
        const usuarioGuardado = await respuesta.json();
        
        // Actualizamos la tabla visual de React
        setUsuarios([...usuarios, usuarioGuardado]);
        
        // Limpiamos el formulario
        setNuevoUsuario({ nombre: '', correo: '', rol: '' });
      } else {
        console.error("Spring Boot rechazó la petición.");
      }
    } catch (error) {
      console.error("Fallo la conexión con el servidor:", error);
    }
  };

  // ==========================================
  // RENDERIZADO (VISTA JSX)
  // ==========================================
  return (
    <div style={{ fontFamily: 'Arial', padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2>Módulo de Gestión de Usuarios (Frontend)</h2>

      {/* Formulario de registro */}
      <div style={{ border: '1px solid #ccc', padding: '20px', marginBottom: '20px', borderRadius: '8px' }}>
        <h3>Registrar Nuevo Usuario</h3>
        <form onSubmit={guardarUsuario} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre Completo"
            value={nuevoUsuario.nombre}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="email"
            name="correo"
            placeholder="Correo Electrónico"
            value={nuevoUsuario.correo}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <input
            type="text"
            name="rol"
            placeholder="Rol (Ej: Cliente, Admin)"
            value={nuevoUsuario.rol}
            onChange={manejarCambio}
            required
            style={{ padding: '8px' }}
          />
          <button type="submit" style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Guardar Usuario
          </button>
        </form>
      </div>

      {/* Tabla de usuarios */}
      <h3>Lista de Usuarios</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#f2f2f2' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>ID</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Nombre</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Correo</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Rol</th>
          </tr>
        </thead>
        <tbody>
          {/* Si no hay usuarios, mostramos un mensaje temporal */}
          {usuarios.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', padding: '15px' }}>
                No hay usuarios registrados en la base de datos.
              </td>
            </tr>
          ) : (
            usuarios.map((usuario) => (
              /* Usamos usuario.id_usuario o usuario.id dependiendo de cómo lo llame tu backend. */
              <tr key={usuario.id_usuario || usuario.id}>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.id_usuario || usuario.id}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.nombre}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.correo}</td>
                <td style={{ border: '1px solid #ddd', padding: '8px' }}>{usuario.rol}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}