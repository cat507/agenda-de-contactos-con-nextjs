const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'El nombre es requerido'],
    trim: true,
    maxlength: [100, 'El nombre no puede tener más de 100 caracteres']
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Email inválido']
  },
  phone: {
    type: String,
    trim: true
  },
  mobile: {
    type: String,
    trim: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  birthday: {
    type: Date
  },
  avatar: {
    type: String,
    default: null
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  notes: {
    type: String,
    maxlength: [1000, 'Las notas no pueden tener más de 1000 caracteres']
  },
  social: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
    whatsapp: String
  },
  work: {
    company: String,
    position: String,
    workEmail: String,
    workPhone: String
  },
  isFavorite: {
    type: Boolean,
    default: false
  },
  isArchived: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Índices para búsquedas eficientes
contactSchema.index({ user: 1, name: 1 });
contactSchema.index({ user: 1, email: 1 });
contactSchema.index({ user: 1, phone: 1 });
contactSchema.index({ user: 1, tags: 1 });
contactSchema.index({ user: 1, birthday: 1 });

// Método para obtener contactos con cumpleaños en un mes específico
contactSchema.statics.findByBirthdayMonth = function(userId, month) {
  return this.find({
    user: userId,
    birthday: {
      $exists: true,
      $ne: null
    }
  }).where('birthday').gte(
    new Date(new Date().getFullYear(), month - 1, 1)
  ).lt(
    new Date(new Date().getFullYear(), month, 1)
  );
};

// Método para buscar contactos por texto
contactSchema.statics.search = function(userId, searchTerm) {
  const regex = new RegExp(searchTerm, 'i');
  return this.find({
    user: userId,
    $or: [
      { name: regex },
      { email: regex },
      { phone: regex },
      { mobile: regex },
      { tags: regex },
      { 'work.company': regex },
      { 'work.position': regex }
    ]
  });
};

// Método para obtener estadísticas del usuario
contactSchema.statics.getStats = function(userId) {
  return this.aggregate([
    { $match: { user: new mongoose.Types.ObjectId(userId) } },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        favorites: { $sum: { $cond: ['$isFavorite', 1, 0] } },
        withBirthday: { $sum: { $cond: [{ $ne: ['$birthday', null] }, 1, 0] } },
        withEmail: { $sum: { $cond: [{ $ne: ['$email', null] }, 1, 0] } },
        withPhone: { $sum: { $cond: [{ $ne: ['$phone', null] }, 1, 0] } }
      }
    }
  ]);
};

module.exports = mongoose.models.Contact || mongoose.model('Contact', contactSchema);
