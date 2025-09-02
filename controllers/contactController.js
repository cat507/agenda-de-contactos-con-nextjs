import { connectDB } from '../lib/mongodb';
import Contact from '../models/Contact';
import Reminder from '../models/Reminder';

// Middleware de autenticación
const authenticateUser = (req) => {
  const userId = req.user?.id;
  if (!userId) {
    throw new Error('No autorizado');
  }
  return userId;
};

// Crear contacto
export const createContact = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);

    const contactData = {
      ...req.body,
      user: userId
    };

    // Crear contacto
    const contact = new Contact(contactData);
    await contact.save();

    // Crear recordatorio de cumpleaños si se especificó
    if (contact.birthday) {
      await Reminder.createBirthdayReminder(userId, contact._id, contact.birthday);
    }

    res.status(201).json({
      success: true,
      message: 'Contacto creado exitosamente',
      contact
    });

  } catch (error) {
    console.error('Error al crear contacto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Obtener todos los contactos con filtros
export const getContacts = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);

    const {
      name,
      email,
      phone,
      birthdayMonth,
      tag,
      search,
      page = 1,
      limit = 20,
      sortBy = 'name',
      sortOrder = 'asc'
    } = req.query;

    let query = { user: userId, isArchived: false };

    // Filtros específicos
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    if (email) {
      query.email = { $regex: email, $options: 'i' };
    }

    if (phone) {
      query.$or = [
        { phone: { $regex: phone, $options: 'i' } },
        { mobile: { $regex: phone, $options: 'i' } }
      ];
    }

    if (birthdayMonth) {
      const month = parseInt(birthdayMonth);
      if (month >= 1 && month <= 12) {
        query.birthday = {
          $exists: true,
          $ne: null
        };
        query.$expr = {
          $eq: [{ $month: '$birthday' }, month]
        };
      }
    }

    if (tag) {
      query.tags = { $in: [tag.toLowerCase()] };
    }

    // Búsqueda general
    if (search) {
      query = { ...query, ...Contact.search(userId, search).getQuery() };
    }

    // Paginación
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Ordenamiento
    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Ejecutar consulta
    const contacts = await Contact.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('user', 'name email');

    // Contar total de resultados
    const total = await Contact.countDocuments(query);

    res.status(200).json({
      success: true,
      contacts,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });

  } catch (error) {
    console.error('Error al obtener contactos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener contacto por ID
export const getContactById = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { id } = req.params;

    const contact = await Contact.findOne({ _id: id, user: userId })
      .populate('user', 'name email');

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }

    res.status(200).json({
      success: true,
      contact
    });

  } catch (error) {
    console.error('Error al obtener contacto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Actualizar contacto
export const updateContact = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { id } = req.params;

    const contact = await Contact.findOne({ _id: id, user: userId });
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }

    // Actualizar contacto
    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'name email');

    // Actualizar recordatorio de cumpleaños si cambió la fecha
    if (req.body.birthday && req.body.birthday !== contact.birthday) {
      // Eliminar recordatorio anterior
      await Reminder.deleteMany({ 
        user: userId, 
        contact: id, 
        type: 'birthday' 
      });

      // Crear nuevo recordatorio
      if (req.body.birthday) {
        await Reminder.createBirthdayReminder(userId, id, req.body.birthday);
      }
    }

    res.status(200).json({
      success: true,
      message: 'Contacto actualizado exitosamente',
      contact: updatedContact
    });

  } catch (error) {
    console.error('Error al actualizar contacto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Eliminar contacto
export const deleteContact = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { id } = req.params;

    const contact = await Contact.findOne({ _id: id, user: userId });
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }

    // Eliminar recordatorios asociados
    await Reminder.deleteMany({ user: userId, contact: id });

    // Eliminar contacto
    await Contact.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: 'Contacto eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error al eliminar contacto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Archivar/Desarchivar contacto
export const toggleArchiveContact = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { id } = req.params;

    const contact = await Contact.findOne({ _id: id, user: userId });
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }

    contact.isArchived = !contact.isArchived;
    await contact.save();

    res.status(200).json({
      success: true,
      message: `Contacto ${contact.isArchived ? 'archivado' : 'desarchivado'} exitosamente`,
      contact
    });

  } catch (error) {
    console.error('Error al archivar contacto:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Marcar/Desmarcar como favorito
export const toggleFavoriteContact = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { id } = req.params;

    const contact = await Contact.findOne({ _id: id, user: userId });
    if (!contact) {
      return res.status(404).json({
        success: false,
        message: 'Contacto no encontrado'
      });
    }

    contact.isFavorite = !contact.isFavorite;
    await contact.save();

    res.status(200).json({
      success: true,
      message: `Contacto ${contact.isFavorite ? 'marcado como favorito' : 'desmarcado de favoritos'}`,
      contact
    });

  } catch (error) {
    console.error('Error al marcar favorito:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener estadísticas
export const getContactStats = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);

    const stats = await Contact.getStats(userId);
    const statsData = stats[0] || {
      total: 0,
      favorites: 0,
      withBirthday: 0,
      withEmail: 0,
      withPhone: 0
    };

    res.status(200).json({
      success: true,
      stats: statsData
    });

  } catch (error) {
    console.error('Error al obtener estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener contactos con cumpleaños próximos
export const getUpcomingBirthdays = async (req, res) => {
  try {
    await connectDB();
    const userId = authenticateUser(req);
    const { days = 30 } = req.query;

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + parseInt(days));

    const contacts = await Contact.find({
      user: userId,
      birthday: {
        $exists: true,
        $ne: null
      },
      $expr: {
        $and: [
          { $gte: [{ $month: '$birthday' }, startDate.getMonth() + 1] },
          { $lte: [{ $month: '$birthday' }, endDate.getMonth() + 1] }
        ]
      }
    }).sort({ birthday: 1 });

    res.status(200).json({
      success: true,
      contacts
    });

  } catch (error) {
    console.error('Error al obtener cumpleaños próximos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

