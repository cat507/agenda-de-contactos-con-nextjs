@echo off
echo 🔧 Configurando variables de entorno para Agenda de Contactos...
echo.

REM Verificar si .env.local ya existe
if exist .env.local (
    echo ❌ El archivo .env.local ya existe.
    echo    Por favor, edítalo manualmente o elimínalo primero.
    pause
    exit /b 1
)

echo 📝 Creando archivo .env.local...

REM Crear el archivo .env.local
(
echo # Variables de entorno para Agenda de Contactos
echo.
echo # MongoDB - Base de datos local
echo MONGODB_URI=mongodb://localhost:27017/agenda-contactos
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
    echo 🔍 IMPORTANTE: Edita este archivo para:
    echo    - Cambiar MONGODB_URI si usas MongoDB Atlas
    echo    - Generar claves JWT_SECRET únicas y seguras
    echo.
    echo 🚀 Ahora puedes ejecutar: npm run dev
) else (
    echo ❌ Error al crear el archivo .env.local
)

pause

