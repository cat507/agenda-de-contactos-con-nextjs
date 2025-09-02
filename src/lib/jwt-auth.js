const jwt = require('jsonwebtoken');
const { cookies } = require('next/headers');

// Verificar token JWT
const verifyToken = async (token) => {
  try {
    if (!token) return null;
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    return decoded;
  } catch (error) {
    console.error('Error al verificar token:', error);
    return null;
  }
};

// Middleware para verificar autenticación
const authenticateUser = async (request) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth-token')?.value;
    
    if (!token) {
      return { isAuthenticated: false, user: null };
    }

    const decoded = await verifyToken(token);
    if (!decoded) {
      return { isAuthenticated: false, user: null };
    }

    return { 
      isAuthenticated: true, 
      user: { id: decoded.userId } 
    };
  } catch (error) {
    console.error('Error en autenticación:', error);
    return { isAuthenticated: false, user: null };
  }
};

// Función helper para obtener usuario autenticado
const getAuthUser = async (request) => {
  const auth = await authenticateUser(request);
  return auth.user;
};

// Generar token JWT
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'fallback-secret', {
    expiresIn: '30d'
  });
};

// Configurar cookie de respuesta
const setAuthCookie = (res, token) => {
  res.setHeader('Set-Cookie', `auth-token=${token}; HttpOnly; Path=/; Max-Age=${30 * 24 * 60 * 60}; SameSite=Strict`);
};

module.exports = {
  verifyToken,
  authenticateUser,
  getAuthUser,
  generateToken,
  setAuthCookie
};
