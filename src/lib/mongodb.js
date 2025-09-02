// lib/mongodb.js
const mongoose = require("mongoose");

let isConnected = false; // Para evitar múltiples conexiones

async function connectDB() {
  if (isConnected) {
    return; // Ya estamos conectados, no hace falta reconectar
  }

  try {
    if (mongoose.connection.readyState === 1) {
      isConnected = true;
      return;
    }

    // Verificar que MONGODB_URI esté definida
    if (!process.env.MONGODB_URI) {
      console.error("❌ MONGODB_URI no está definida en las variables de entorno");
      throw new Error("MONGODB_URI no está configurada");
    }

    console.log("🔌 Intentando conectar a MongoDB...");
    console.log("📍 URI:", process.env.MONGODB_URI.replace(/\/\/[^:]+:[^@]+@/, "//***:***@")); // Ocultar credenciales

    // Configuración mínima y compatible
    const db = await mongoose.connect(process.env.MONGODB_URI);

    isConnected = db.connections[0].readyState === 1;
    
    if (isConnected) {
      console.log("✅ Conectado a MongoDB exitosamente");
      console.log("🏗️  Base de datos:", db.connection.name);
      console.log("🌐 Host:", db.connection.host);
      console.log("🔢 Puerto:", db.connection.port);
    } else {
      throw new Error("No se pudo establecer la conexión");
    }

  } catch (error) {
    console.error("❌ Error de conexión a MongoDB:", error.message);
    
    // Mensajes de error más específicos
    if (error.code === 'ENOTFOUND') {
      throw new Error("No se puede resolver el host de MongoDB. Verifica la URI y tu conexión a internet.");
    } else if (error.code === 'ECONNREFUSED') {
      throw new Error("Conexión rechazada. Verifica que MongoDB esté ejecutándose y la URI sea correcta.");
    } else if (error.code === 'EAUTH') {
      throw new Error("Error de autenticación. Verifica el usuario y contraseña en la URI.");
    } else if (error.message.includes('buffermaxentries') || error.message.includes('bufferCommands')) {
      throw new Error("Error de configuración: Opciones de MongoDB no compatibles. Usando configuración mínima.");
    } else {
      throw new Error(`Error de conexión: ${error.message}`);
    }
  }
}

module.exports = { connectDB };
