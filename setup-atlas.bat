@echo off
echo ☁️ Configurando MongoDB Atlas para Agenda de Contactos...
echo.

REM Verificar si .env.local ya existe
if exist .env.local (
    echo ❌ El archivo .env.local ya existe.
    echo    Por favor, edítalo manualmente o elimínalo primero.
    pause
    exit /b 1
)

echo 📝 Creando archivo .env.local para MongoDB Atlas...
echo.
echo 🔍 IMPORTANTE: Necesitas tener una cuenta en MongoDB Atlas
echo    Ve a: https://cloud.mongodb.com
echo    Crea un cluster gratuito y obtén tu URI de conexión
echo.

REM Crear el archivo .env.local con configuración de Atlas
(
echo # Variables de entorno para Agenda de Contactos con MongoDB Atlas
echo.
echo # MongoDB Atlas - Reemplaza con tu URI real
echo MONGODB_URI=mongodb+srv://usuario:contraseña@cluster0.abc12.mongodb.net/agenda-contactos?retryWrites=true&w=majority
echo.
echo # JWT Secret ^(genera una clave segura^)
echo JWT_SECRET=agenda-contactos-jwt-secret-key-2024-super-segura
echo.
echo # NextAuth
echo NEXTAUTH_SECRET=agenda-contactos-nextauth-secret-2024
echo NEXTAUTH_URL=http://localhost:3000
echo.
echo # Configuración de la aplicación
echo NODE_ENV=development
) > .env.local

if exist .env.local (
    echo ✅ Archivo .env.local creado exitosamente!
    echo.
    echo 📋 Contenido del archivo:
    echo ----------------------------------------
    type .env.local
    echo ----------------------------------------
    echo.
    echo 🔧 PASOS PARA COMPLETAR LA CONFIGURACIÓN:
    echo.
    echo 1. Ve a https://cloud.mongodb.com
    echo 2. Crea una cuenta gratuita
    echo 3. Crea un cluster gratuito ^(M0^)
    echo 4. Crea un usuario de base de datos
    echo 5. Permite acceso desde cualquier IP ^(0.0.0.0/0^)
    echo 6. Obtén tu URI de conexión
    echo 7. Reemplaza la MONGODB_URI en .env.local
    echo.
    echo 🚀 Después ejecuta: npm run dev
) else (
    echo ❌ Error al crear el archivo .env.local
)

pause

