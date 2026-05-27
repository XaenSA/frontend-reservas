import { useState } from 'react';

export default function Auth() {
  // ==========================================
  // ESTADOS
  // ==========================================
  const [esLogin, setEsLogin] = useState(true); // Cambia entre Login (true) y Registro (false)
  const [mensaje, setMensaje] = useState({ texto: '', tipo: '' }); // Para mostrar alertas
  
  const [datosUsuario, setDatosUsuario] = useState({
    nombre: '',
    correo: '',
    rol: 'Cliente', // Valor por defecto
    contrasena: ''
  });

  // ==========================================
  // MÉTODOS
  // ==========================================
  const manejarCambio = (e) => {
    setDatosUsuario({
      ...datosUsuario,
      [e.target.name]: e.target.value
    });
  };

  const procesarFormulario = async (e) => {
    e.preventDefault();
    setMensaje({ texto: 'Procesando...', tipo: 'info' });

    // Decidimos a qué ruta de Spring Boot enviar los datos
    const url = esLogin 
      ? 'http://localhost:8080/api/auth/login' 
      : 'http://localhost:8080/api/auth/registro';

    try {
      const respuesta = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosUsuario)
      });

      // Como el backend devuelve texto plano (ResponseEntity<String>), usamos .text()
      const textoRespuesta = await respuesta.text();

      if (respuesta.ok) {
        // "Autenticación satisfactoria" o "Usuario registrado exitosamente"
        setMensaje({ texto: textoRespuesta, tipo: 'exito' });
        
        // Si se registró exitosamente, lo pasamos a la pantalla de login
        if (!esLogin) {
          setTimeout(() => setEsLogin(true), 2000);
        }
      } else {
        // "Error en la autenticación" (Status 401)
        setMensaje({ texto: textoRespuesta, tipo: 'error' });
      }
    } catch (error) {
      console.error("Fallo la conexión:", error);
      setMensaje({ texto: 'Error de conexión con el servidor.', tipo: 'error' });
    }
  };

  // ==========================================
  // RENDERIZADO VISUAL
  // ==========================================
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f7f6', fontFamily: 'Arial' }}>
      <div style={{ backgroundColor: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
        
        <h2 style={{ textAlign: 'center', color: '#333' }}>
          {esLogin ? 'Iniciar Sesión' : 'Registrar Cuenta'}
        </h2>

        {/* Alertas de Éxito o Error */}
        {mensaje.texto && (
          <div style={{ 
            padding: '10px', 
            marginBottom: '15px', 
            borderRadius: '5px', 
            textAlign: 'center',
            backgroundColor: mensaje.tipo === 'error' ? '#f8d7da' : mensaje.tipo === 'exito' ? '#d4edda' : '#e2e3e5',
            color: mensaje.tipo === 'error' ? '#721c24' : mensaje.tipo === 'exito' ? '#155724' : '#383d41'
          }}>
            {mensaje.texto}
          </div>
        )}

        <form onSubmit={procesarFormulario} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {/* Estos campos solo se muestran si el usuario se está registrando */}
          {!esLogin && (
            <>
              <input
                type="text"
                name="nombre"
                placeholder="Nombre Completo"
                value={datosUsuario.nombre}
                onChange={manejarCambio}
                required={!esLogin}
                style={inputStyle}
              />
              <select name="rol" value={datosUsuario.rol} onChange={manejarCambio} style={inputStyle}>
                <option value="Cliente">Cliente</option>
                <option value="Administrador">Administrador</option>
              </select>
            </>
          )}

          {/* Campos obligatorios para ambos (Login y Registro) */}
          <input
            type="email"
            name="correo"
            placeholder="Correo Electrónico"
            value={datosUsuario.correo}
            onChange={manejarCambio}
            required
            style={inputStyle}
          />
          <input
            type="password"
            name="contrasena"
            placeholder="Contraseña"
            value={datosUsuario.contrasena}
            onChange={manejarCambio}
            required
            style={inputStyle}
          />

          <button type="submit" style={{ padding: '12px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', fontWeight: 'bold' }}>
            {esLogin ? 'Ingresar' : 'Registrarme'}
          </button>
        </form>

        {/* Botón para alternar entre pantallas */}
        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#666' }}>
          {esLogin ? '¿No tienes cuenta?' : '¿Ya tienes una cuenta?'}
          <button 
            onClick={() => { setEsLogin(!esLogin); setMensaje({texto: '', tipo: ''}); }} 
            style={{ background: 'none', border: 'none', color: '#007BFF', cursor: 'pointer', textDecoration: 'underline', marginLeft: '5px' }}>
            {esLogin ? 'Regístrate aquí' : 'Inicia sesión'}
          </button>
        </p>

      </div>
    </div>
  );
}

// Estilo reutilizable para los inputs
const inputStyle = { padding: '12px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '14px' };