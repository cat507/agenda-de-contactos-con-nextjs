# ☁️ Configuración Rápida de MongoDB Atlas

## 🚀 Configuración en 5 minutos

### 1. Crear cuenta en MongoDB Atlas
- Ve a [cloud.mongodb.com](https://cloud.mongodb.com)
- Crea una cuenta gratuita
- Selecciona "Free" (M0) - 512MB gratis

### 2. Crear Cluster
- Click en "Build a Database"
- Selecciona "FREE" (M0)
- Selecciona tu proveedor (AWS, Google Cloud, Azure)
- Selecciona región más cercana
- Click "Create"

### 3. Configurar Acceso
- **Database Access**: Click "Create Database User"
  - Username: `agenda_user`
  - Password: `Agenda2024!` (o una contraseña segura)
  - Role: `Read and write to any database`
  - Click "Create User"

- **Network Access**: Click "Add IP Address"
  - Click "Allow Access from Anywhere" (0.0.0.0/0)
  - Click "Confirm"

### 4. Obtener URI de Conexión
- Click en "Connect"
- Selecciona "Connect your application"
- Copia la URI que aparece

### 5. Crear archivo .env.local
Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# MongoDB Atlas
MONGODB_URI=mongodb+srv://agenda_user:Agenda2024!@cluster0.abc12.mongodb.net/agenda-contactos?retryWrites=true&w=majority

# JWT Secret
JWT_SECRET=agenda-contactos-jwt-secret-key-2024-super-segura

# NextAuth
NEXTAUTH_SECRET=agenda-contactos-nextauth-secret-2024
NEXTAUTH_URL=http://localhost:3000

# Configuración
NODE_ENV=development
```

## 🔍 Verificar Conexión

1. **Guarda el archivo `.env.local`**
2. **Reinicia la aplicación**: `npm run dev`
3. **Verifica en la consola** que aparezca:
   ```
   🔌 Intentando conectar a MongoDB...
   ✅ Conectado a MongoDB exitosamente
   🏗️  Base de datos: agenda-contactos
   ```

## ❌ Solución de Problemas Comunes

### Error: "No se puede resolver el host"
- Verifica que el cluster esté activo en Atlas
- Verifica tu conexión a internet
- Verifica que la URI sea correcta

### Error: "Error de autenticación"
- Verifica usuario y contraseña en la URI
- Verifica que el usuario tenga permisos de lectura/escritura
- Verifica que no haya espacios extra en la contraseña

### Error: "Conexión rechazada"
- Verifica que tu IP esté permitida en Network Access
- Para desarrollo, usa `0.0.0.0/0` (permite acceso desde cualquier lugar)

## 📝 Notas Importantes

- **MongoDB Atlas gratuito** incluye 512MB de almacenamiento
- **La base de datos se crea automáticamente** cuando te conectas por primera vez
- **El nombre de la base de datos** se especifica en la URI (después del último `/`)
- **Para producción**, restringe el acceso por IP específicas
- **Nunca commits el archivo `.env.local`** (está en .gitignore)

## 🎯 URI de Ejemplo

```
mongodb+srv://usuario:contraseña@cluster0.abc12.mongodb.net/nombre-base-datos?retryWrites=true&w=majority
```

**Partes importantes:**
- `usuario:contraseña` - Credenciales de Database Access
- `cluster0.abc12.mongodb.net` - Tu cluster específico
- `nombre-base-datos` - Nombre de tu base de datos
- `?retryWrites=true&w=majority` - Parámetros de conexión

