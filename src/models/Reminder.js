import mongoose from 'mongoose';

const reminderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  contact: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Contact',
    required: true
  },
  type: {
    type: String,
    enum: ['birthday', 'custom'],
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: [100, 'El título no puede tener más de 100 caracteres']
  },
  description: {
    type: String,
    maxlength: [500, 'La descripción no puede tener más de 500 caracteres']
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String, // formato HH:MM
    default: '09:00'
  },
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringType: {
    type: String,
    enum: ['yearly', 'monthly', 'weekly', 'daily'],
    default: 'yearly'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  notificationSent: {
    type: Boolean,
    default: false
  },
  notificationDate: {
    type: Date
  }
}, {
  timestamps: true
});

// Índices para búsquedas eficientes
reminderSchema.index({ user: 1, date: 1 });
reminderSchema.index({ user: 1, isActive: 1 });
reminderSchema.index({ contact: 1, type: 1 });

// Método para obtener recordatorios próximos
reminderSchema.statics.getUpcoming = function(userId, days = 7) {
  const startDate = new Date();
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + days);
  
  return this.find({
    user: userId,
    isActive: true,
    date: {
      $gte: startDate,
      $lte: endDate
    }
  }).populate('contact', 'name avatar email phone');
};

// Método para obtener recordatorios de cumpleaños del mes
reminderSchema.statics.getBirthdayReminders = function(userId, month) {
  const startDate = new Date(new Date().getFullYear(), month - 1, 1);
  const endDate = new Date(new Date().getFullYear(), month, 0);
  
  return this.find({
    user: userId,
    type: 'birthday',
    isActive: true,
    date: {
      $gte: startDate,
      $lte: endDate
    }
  }).populate('contact', 'name avatar email phone birthday');
};

// Middleware para crear recordatorio automático de cumpleaños
reminderSchema.statics.createBirthdayReminder = async function(userId, contactId, birthday) {
  if (!birthday) return null;
  
  // Crear recordatorio para el próximo cumpleaños
  const now = new Date();
  const nextBirthday = new Date(birthday);
  nextBirthday.setFullYear(now.getFullYear());
  
  // Si ya pasó este año, programar para el próximo año
  if (nextBirthday < now) {
    nextBirthday.setFullYear(now.getFullYear() + 1);
  }
  
  return await this.create({
    user: userId,
    contact: contactId,
    type: 'birthday',
    title: `Cumpleaños de ${contactId.name}`,
    date: nextBirthday,
    isRecurring: true,
    recurringType: 'yearly'
  });
};

export default mongoose.models.Reminder || mongoose.model('Reminder', reminderSchema);
