# 📱 Sistema de Agenda de Contactos Personales

Un sistema moderno, completo y profesional para gestionar contactos personales, construido con **Next.js 15**, **MongoDB**, **TailwindCSS** y **JWT**. Esta aplicación te permite organizar, buscar y gestionar todos tus contactos de manera eficiente y segura.

## ✨ Características Principales

### 🔐 **Sistema de Autenticación Completo**
- **Registro de usuarios** con validaciones y encriptación de contraseñas
- **Login seguro** con JWT y cookies HttpOnly
- **Sesiones persistentes** que se mantienen entre navegaciones
- **Logout automático** con limpieza de cookies
- **Protección de rutas** automática para usuarios no autenticados

### 👥 **Gestión Completa de Contactos**
- **CRUD completo**: Crear, Leer, Actualizar y Eliminar contactos
- **Información detallada**: nombre, email, teléfonos, dirección, cumpleaños
- **Campos personalizables**: etiquetas, notas, redes sociales, información laboral
- **Estados especiales**: marcar favoritos, archivar contactos
- **Validaciones automáticas** en todos los campos

### 🔍 **Búsquedas y Filtros Avanzados**
- **Búsqueda en tiempo real** por nombre, email, teléfono o etiquetas
- **Filtros múltiples**: por etiquetas, mes de cumpleaños, favoritos, archivados
- **Ordenamiento flexible** por nombre, fecha de creación, etc.
- **Paginación automática** para grandes volúmenes de datos
- **Búsqueda inteligente** que encuentra coincidencias parciales

### 📊 **Dashboard Inteligente**
- **Estadísticas en tiempo real**: total de contactos, favoritos, cumpleaños
- **Vista general** de todos los contactos organizados
- **Filtros visuales** para organizar la información rápidamente
- **Acciones rápidas** para gestionar contactos
- **Diseño responsivo** que se adapta a cualquier dispositivo

### 🎨 **Interfaz Moderna y Profesional**
- **Diseño limpio** con TailwindCSS 4
- **Componentes reutilizables** y accesibles
- **Animaciones suaves** y transiciones elegantes
- **Tema consistente** en toda la aplicación
- **Iconos Heroicons** para mejor experiencia visual

## 🚀 Tecnologías Utilizadas

### **Frontend**
- **Next.js 15** - Framework React con App Router
- **React 19** - Biblioteca de interfaz de usuario
- **TailwindCSS 4** - Framework CSS utility-first
- **Heroicons** - Iconos SVG modernos y accesibles

### **Backend**
- **Next.js API Routes** - APIs REST nativas
- **MongoDB** - Base de datos NoSQL flexible
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens

### **Seguridad y Utilidades**
- **bcryptjs** - Encriptación de contraseñas
- **jsonwebtoken** - Manejo de tokens JWT
- **PostCSS** - Procesamiento de CSS
- **ESLint** - Linting y calidad de código

## 📋 Requisitos Previos

### **Software Necesario**
- **Node.js** 18+ (recomendado 20+)
- **npm** o **yarn** como gestor de paquetes
- **MongoDB** (local o MongoDB Atlas)

### **Conocimientos Básicos**
- Familiaridad con JavaScript/React
- Conceptos básicos de bases de datos
- Entendimiento de APIs REST

## 🛠️ Instalación y Configuración

### **1. Clonar el Repositorio**
```bash
git clone <tu-repositorio>
cd agenda-contactos
```

### **2. Instalar Dependencias**
```bash
npm install
# o
yarn install
```

### **3. Configurar Variables de Entorno**
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# MongoDB - Conexión a la base de datos
MONGODB_URI=mongodb://localhost:27017/agenda-contactos

# Para MongoDB Atlas (recomendado para producción):
# MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/agenda-contactos

# JWT Secret - Clave secreta para tokens (¡MUY IMPORTANTE!)
JWT_SECRET=tu-clave-secreta-super-segura-aqui-minimo-32-caracteres

# Configuración de la aplicación
NODE_ENV=development
```

### **4. Configurar MongoDB**

#### **Opción A: MongoDB Local**
```bash
# Iniciar MongoDB
mongod

# En otra terminal, crear la base de datos
mongosh
use agenda-contactos
```

#### **Opción B: MongoDB Atlas (Recomendado)**
1. Ve a [MongoDB Atlas](https://cloud.mongodb.com/)
2. Crea una cuenta gratuita
3. Crea un nuevo cluster
4. Obtén la URI de conexión
5. Reemplaza `MONGODB_URI` en tu `.env.local`

### **5. Ejecutar la Aplicación**
```bash
# Desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:3000
```

## 📁 Estructura del Proyecto

```
agenda-contactos/
├── 📁 app/                          # App Router de Next.js 13+
│   ├── 📁 api/                      # APIs REST completas
│   │   ├── 📁 auth/                 # Autenticación
│   │   │   ├── login/route.js       # Login de usuarios
│   │   │   ├── register/route.js    # Registro de usuarios
│   │   │   └── logout/route.js      # Logout de usuarios
│   │   ├── 📁 contacts/             # Gestión de contactos
│   │   │   ├── route.js             # CRUD principal
│   │   │   ├── stats/route.js       # Estadísticas
│   │   │   ├── birthdays/route.js   # Cumpleaños próximos
│   │   │   └── 📁 [id]/             # Operaciones por ID
│   │   │       ├── route.js         # GET, PUT, DELETE
│   │   │       ├── favorite/        # Marcar favoritos
│   │   │       └── archive/         # Archivar contactos
│   │   └── 📁 profile/              # Perfil del usuario
│   │       └── route.js             # GET, PUT del perfil
│   ├── 📁 auth/                     # Páginas de autenticación
│   │   ├── login/page.jsx           # Página de login
│   │   └── register/page.jsx        # Página de registro
│   ├── 📁 dashboard/                # Dashboard principal
│   │   └── page.jsx                 # Panel de control
│   ├── layout.jsx                   # Layout principal
│   ├── page.jsx                     # Landing page
│   └── globals.css                  # Estilos globales
├── 📁 components/                    # Componentes React
│   ├── ContactCard.jsx              # Tarjeta de contacto
│   ├── ContactForm.jsx              # Formulario de contacto
│   └── 📁 ui/                       # Componentes base
├── 📁 lib/                          # Utilidades y configuraciones
│   ├── mongodb.js                   # Conexión a MongoDB
│   ├── jwt-auth.js                  # Autenticación JWT
│   └── auth.js                      # Configuración NextAuth
├── 📁 models/                       # Modelos de Mongoose
│   ├── User.js                      # Modelo de usuario
│   ├── Contact.js                   # Modelo de contacto
│   └── Reminder.js                  # Modelo de recordatorios
├── 📁 controllers/                  # Lógica de negocio
│   ├── authController.js            # Controlador de autenticación
│   └── contactController.js         # Controlador de contactos
├── package.json                     # Dependencias del proyecto
├── tailwind.config.js               # Configuración de TailwindCSS
├── postcss.config.mjs               # Configuración de PostCSS
├── eslint.config.mjs                # Configuración de ESLint
└── README.md                        # Este archivo
```

## 🔧 API Endpoints Detallados

### **🔐 Autenticación**
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Registro de usuario con validaciones |
| `POST` | `/api/auth/login` | Login con JWT y cookies |
| `POST` | `/api/auth/logout` | Logout limpiando cookies |

### **👥 Contactos (CRUD)**
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/contacts` | Listar contactos con filtros |
| `POST` | `/api/contacts` | Crear nuevo contacto |
| `GET` | `/api/contacts/[id]` | Obtener contacto por ID |
| `PUT` | `/api/contacts/[id]` | Actualizar contacto |
| `DELETE` | `/api/contacts/[id]` | Eliminar contacto |

### **⭐ Funcionalidades Especiales**
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `PATCH` | `/api/contacts/[id]/favorite` | Marcar/desmarcar favorito |
| `PATCH` | `/api/contacts/[id]/archive` | Archivar/desarchivar |
| `GET` | `/api/contacts/stats` | Estadísticas de contactos |
| `GET` | `/api/contacts/birthdays` | Cumpleaños próximos |

### **👤 Perfil de Usuario**
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/profile` | Obtener perfil del usuario |
| `PUT` | `/api/profile` | Actualizar perfil |

## 🎯 Cómo Usar la Aplicación

### **1. 🚀 Primeros Pasos**
1. **Accede** a `http://localhost:3000`
2. **Regístrate** en `/auth/register` con tu nombre, email y contraseña
3. **Inicia sesión** en `/auth/login`
4. **¡Comienza a usar tu agenda!**

### **2. 👥 Gestión de Contactos**

#### **Crear un Contacto**
- Haz clic en **"Nuevo Contacto"** en el dashboard
- Llena los campos requeridos (nombre es obligatorio)
- Agrega información adicional como teléfono, email, cumpleaños
- Asigna etiquetas para organizar (familia, trabajo, amigos)
- Guarda el contacto

#### **Editar un Contacto**
- Haz clic en el **botón de editar** en cualquier tarjeta de contacto
- Modifica los campos que desees
- Guarda los cambios

#### **Eliminar un Contacto**
- Haz clic en el **botón de eliminar** en la tarjeta del contacto
- Confirma la acción
- El contacto se eliminará permanentemente

#### **Marcar Favoritos**
- Haz clic en la **estrella** en la tarjeta del contacto
- Los favoritos se destacan y puedes filtrar por ellos

#### **Archivar Contactos**
- Haz clic en el **botón de archivar** para ocultar contactos
- Los contactos archivados no aparecen en la vista principal
- Puedes verlos activando el filtro de archivados

### **3. 🔍 Búsquedas y Filtros**

#### **Búsqueda General**
- Escribe en el **campo de búsqueda** en tiempo real
- Busca por nombre, email, teléfono o etiquetas
- Los resultados se actualizan automáticamente

#### **Filtros Avanzados**
- **Por etiquetas**: Selecciona familia, trabajo, amigos
- **Por cumpleaños**: Filtra por mes específico
- **Por estado**: Solo favoritos, solo archivados
- **Combinar filtros**: Usa múltiples filtros simultáneamente

### **4. 📊 Dashboard y Estadísticas**
- **Vista general** de todos tus contactos
- **Estadísticas en tiempo real**:
  - Total de contactos
  - Número de favoritos
  - Contactos con cumpleaños
  - Contactos mostrados actualmente
- **Acciones rápidas** para gestionar contactos

## 🔒 Seguridad Implementada

### **🛡️ Autenticación JWT**
- **Tokens seguros** con expiración de 30 días
- **Cookies HttpOnly** para prevenir ataques XSS
- **Verificación automática** en todas las rutas protegidas

### **🔐 Encriptación de Contraseñas**
- **bcrypt** con salt de 12 rondas
- **Hashing seguro** antes de guardar en la base de datos
- **Comparación segura** para verificar contraseñas

### **🛡️ Protección de Rutas**
- **Middleware de autenticación** automático
- **Validación de entrada** en todos los endpoints
- **Sanitización de datos** antes de procesar

### **🔒 Cookies Seguras**
- **HttpOnly** para prevenir acceso desde JavaScript
- **SameSite=Strict** para prevenir CSRF
- **Expiración automática** de sesiones

## 📱 Características Móviles

### **📱 Diseño Responsivo**
- **Adaptativo** para todos los tamaños de pantalla
- **Touch-friendly** con botones optimizados para móvil
- **Navegación móvil** con menú hamburguesa

### **🎯 Optimizaciones Móviles**
- **Grid adaptativo** que se ajusta al dispositivo
- **Botones de tamaño adecuado** para pantallas táctiles
- **Formularios optimizados** para móvil

## 🚀 Despliegue en Producción

### **🌐 Vercel (Recomendado)**
```bash
# Instalar Vercel CLI
npm install -g vercel

# Desplegar
vercel
```

### **🐳 Docker**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### **🔧 Variables de Entorno en Producción**
```env
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/agenda-contactos
JWT_SECRET=clave-super-secreta-de-produccion-minimo-64-caracteres
NODE_ENV=production
```

## 🧪 Testing y Calidad

### **🔍 Linting y Formateo**
```bash
# Ejecutar ESLint
npm run lint

# Verificar tipos (si usas TypeScript)
npm run type-check
```

### **🏗️ Construcción**
```bash
# Construir para producción
npm run build

# Verificar que la construcción sea exitosa
npm run start
```

## 🔮 Próximas Características

### **📸 Funcionalidades de Imagen**
- [ ] **Subida de fotos de perfil** con Cloudinary
- [ ] **Optimización automática** de imágenes
- [ ] **Galería de fotos** por contacto

### **🎂 Recordatorios Inteligentes**
- [ ] **Notificaciones automáticas** de cumpleaños
- [ ] **Emails automáticos** con Nodemailer
- [ ] **Recordatorios personalizables** por contacto

### **📊 Funcionalidades Avanzadas**
- [ ] **Exportar/Importar** contactos en CSV/JSON
- [ ] **Backup automático** de datos
- [ ] **Sincronización** entre dispositivos
- [ ] **API pública** para desarrolladores

### **🎨 Personalización**
- [ ] **Temas oscuro/claro** automático
- [ ] **Colores personalizables** por usuario
- [ ] **Layouts personalizables** del dashboard

### **📱 Aplicación Móvil**
- [ ] **PWA** (Progressive Web App)
- [ ] **Notificaciones push** para móvil
- [ ] **Sincronización offline** de datos

## 🤝 Contribuir al Proyecto

### **🔧 Configuración del Entorno de Desarrollo**
1. **Fork** el repositorio
2. **Clona** tu fork localmente
3. **Instala** las dependencias: `npm install`
4. **Crea** una rama para tu feature
5. **Desarrolla** y **prueba** tu funcionalidad
6. **Haz commit** de tus cambios
7. **Push** a tu rama
8. **Crea** un Pull Request

### **📝 Guías de Contribución**
- **Sigue** las convenciones de código existentes
- **Documenta** nuevas funcionalidades
- **Escribe tests** para código nuevo
- **Mantén** la cobertura de tests alta
- **Usa** mensajes de commit descriptivos

### **🐛 Reportar Bugs**
- **Busca** en issues existentes
- **Crea** un nuevo issue con:
  - Descripción detallada del problema
  - Pasos para reproducir
  - Comportamiento esperado vs actual
  - Información del sistema

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Ver el archivo `LICENSE` para más detalles.

## 🆘 Soporte y Ayuda

### **📚 Recursos de Ayuda**
1. **Documentación** de Next.js: [nextjs.org/docs](https://nextjs.org/docs)
2. **Guía de TailwindCSS**: [tailwindcss.com/docs](https://tailwindcss.com/docs)
3. **Documentación de MongoDB**: [docs.mongodb.com](https://docs.mongodb.com)

### **💬 Comunidad**
- **GitHub Issues**: Para bugs y feature requests
- **Discussions**: Para preguntas y discusiones
- **Wiki**: Documentación adicional y ejemplos

### **🔧 Problemas Comunes**

#### **Error de Conexión a MongoDB**
```bash
# Verificar que MongoDB esté ejecutándose
mongod

# Verificar la URI en .env.local
MONGODB_URI=mongodb://localhost:27017/agenda-contactos
```

#### **Error de JWT Secret**
```bash
# Generar una clave secreta segura
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Usar la clave generada en .env.local
JWT_SECRET=tu-clave-generada-aqui
```

#### **Error de Dependencias**
```bash
# Limpiar cache e instalar de nuevo
rm -rf node_modules package-lock.json
npm install
```

## 🙏 Agradecimientos

- **Vercel** por Next.js y el hosting gratuito
- **Tailwind Labs** por el increíble framework CSS
- **MongoDB** por la base de datos flexible
- **Heroicons** por los iconos elegantes
- **Comunidad open source** por todas las librerías

## 📈 Roadmap del Proyecto

### **🚀 Versión 1.0 (Actual)**
- ✅ Sistema de autenticación completo
- ✅ CRUD de contactos
- ✅ Búsquedas y filtros avanzados
- ✅ Dashboard responsivo
- ✅ API REST completa

### **🚀 Versión 1.1 (Próxima)**
- [ ] Subida de imágenes de perfil
- [ ] Recordatorios de cumpleaños
- [ ] Exportar/Importar contactos
- [ ] Temas oscuro/claro

### **🚀 Versión 2.0 (Futura)**
- [ ] Aplicación móvil nativa
- [ ] Sincronización en tiempo real
- [ ] API pública para desarrolladores
- [ ] Integración con servicios externos

---

## 🎉 ¡Tu Sistema de Agenda de Contactos está Listo!

**¡Felicidades!** Has implementado un sistema completo y profesional para gestionar tus contactos personales. La aplicación incluye:

✅ **Backend robusto** con APIs REST completas  
✅ **Frontend moderno** con diseño responsivo  
✅ **Base de datos** configurada y optimizada  
✅ **Sistema de autenticación** seguro y confiable  
✅ **Funcionalidades avanzadas** de búsqueda y filtrado  
✅ **Documentación completa** para desarrollo y uso  

### **🚀 Próximos Pasos Recomendados**

1. **Prueba la aplicación** en desarrollo
2. **Personaliza** según tus necesidades
3. **Despliega** en producción (Vercel recomendado)
4. **Comparte** con otros desarrolladores
5. **Contribuye** al proyecto open source

**¡Disfruta gestionando tus contactos de manera profesional y eficiente!** 🎯

---

*¿Tienes preguntas o necesitas ayuda? ¡Abre un issue en GitHub o únete a las discusiones!*
