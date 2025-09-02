# 🔧 Configuración de MongoDB para Agenda de Contactos

## 📋 Requisitos Previos

1. **MongoDB instalado** en tu máquina local, o
2. **MongoDB Atlas** (base de datos en la nube)

## 🚀 Opción 1: MongoDB Local

### Instalar MongoDB en Windows:

1. **Descargar MongoDB Community Server** desde [mongodb.com](https://www.mongodb.com/try/download/community)
2. **Instalar** siguiendo el asistente
3. **Crear carpeta de datos**: `C:\data\db`
4. **Iniciar MongoDB**:
   ```bash
   # En una terminal como administrador
   "C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe"
   ```

### Configurar variables de entorno:

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# MongoDB Local
MONGODB_URI=mongodb://localhost:27017/agenda-contactos

# JWT Secret
JWT_SECRET=agenda-contactos-jwt-secret-key-2024-super-segura

# NextAuth
NEXTAUTH_SECRET=agenda-contactos-nextauth-secret-2024
NEXTAUTH_URL=http://localhost:3000

# Configuración
NODE_ENV=development
```

## ☁️ Opción 2: MongoDB Atlas (Recomendado)

### 1. Crear cuenta en MongoDB Atlas:
- Ve a [cloud.mongodb.com](https://cloud.mongodb.com)
- Crea una cuenta gratuita
- Crea un nuevo cluster (gratis)

### 2. Configurar acceso:
- **Database Access**: Crea un usuario y contraseña
- **Network Access**: Permite acceso desde `0.0.0.0/0` (desarrollo)

### 3. Obtener URI de conexión:
- Click en "Connect"
- Selecciona "Connect your application"
- Copia la URI

### 4. Configurar variables de entorno:

```bash
# MongoDB Atlas
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.abc12.mongodb.net/agenda-contactos?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=agenda-contactos-jwt-secret-key-2024-super-segura

# NextAuth
NEXTAUTH_SECRET=agenda-contactos-nextauth-secret-2024
NEXTAUTH_URL=http://localhost:3000

# Configuración
NODE_ENV=development
```

## 🔍 Verificar Conexión

1. **Crear el archivo `.env.local`** con las variables correctas
2. **Reiniciar la aplicación**: `npm run dev`
3. **Verificar en la consola** que aparezca:
   ```
   🔌 Intentando conectar a MongoDB...
   ✅ Conectado a MongoDB exitosamente
   🏗️  Base de datos: agenda-contactos
   ```

## ❌ Solución de Problemas

### Error: "MONGODB_URI no está configurada"
- Verifica que el archivo `.env.local` existe
- Verifica que la variable `MONGODB_URI` esté definida

### Error: "No se puede resolver el host"
- Verifica tu conexión a internet
- Verifica que la URI sea correcta
- Para Atlas, verifica que el cluster esté activo

### Error: "Conexión rechazada"
- Para MongoDB local: verifica que el servicio esté ejecutándose
- Para Atlas: verifica que la IP esté permitida en Network Access

### Error: "Error de autenticación"
- Verifica usuario y contraseña en la URI
- Para Atlas: verifica que el usuario tenga permisos de lectura/escritura

## 📝 Notas Importantes

- **Nunca commits el archivo `.env.local`** (está en .gitignore)
- **Usa contraseñas fuertes** para JWT_SECRET
- **Para producción**, usa variables de entorno del servidor
- **MongoDB Atlas gratuito** incluye 512MB de almacenamiento

