# 🔧 Configurando variables de entorno para Agenda de Contactos

Write-Host "🔧 Configurando variables de entorno para Agenda de Contactos..." -ForegroundColor Cyan
Write-Host ""

# Verificar si .env.local ya existe
if (Test-Path ".env.local") {
    Write-Host "❌ El archivo .env.local ya existe." -ForegroundColor Red
    Write-Host "   Por favor, edítalo manualmente o elimínalo primero." -ForegroundColor Yellow
    Read-Host "Presiona Enter para continuar"
    exit 1
}

Write-Host "📝 Creando archivo .env.local..." -ForegroundColor Green

# Contenido del archivo .env.local
$envContent = @"
# Variables de entorno para Agenda de Contactos

# MongoDB - Base de datos local
MONGODB_URI=mongodb://localhost:27017/agenda-contactos

# JWT Secret (genera una clave segura)
JWT_SECRET=agenda-contactos-jwt-secret-key-2024-super-segura

# NextAuth
NEXTAUTH_SECRET=agenda-contactos-nextauth-secret-2024
NEXTAUTH_URL=http://localhost:3000

# Configuración de la aplicación
NODE_ENV=development
"@

# Crear el archivo
try {
    $envContent | Out-File -FilePath ".env.local" -Encoding UTF8
    Write-Host "✅ Archivo .env.local creado exitosamente!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Contenido del archivo:" -ForegroundColor Cyan
    Write-Host "----------------------------------------" -ForegroundColor Gray
    Get-Content ".env.local" | ForEach-Object { Write-Host $_ -ForegroundColor White }
    Write-Host "----------------------------------------" -ForegroundColor Gray
    Write-Host ""
    Write-Host "🔍 IMPORTANTE: Edita este archivo para:" -ForegroundColor Yellow
    Write-Host "   - Cambiar MONGODB_URI si usas MongoDB Atlas" -ForegroundColor White
    Write-Host "   - Generar claves JWT_SECRET únicas y seguras" -ForegroundColor White
    Write-Host ""
    Write-Host "🚀 Ahora puedes ejecutar: npm run dev" -ForegroundColor Green
} catch {
    Write-Host "❌ Error al crear el archivo .env.local: $($_.Exception.Message)" -ForegroundColor Red
}

Read-Host "Presiona Enter para continuar"

