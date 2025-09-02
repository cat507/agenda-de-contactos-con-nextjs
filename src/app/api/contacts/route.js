import { NextResponse } from 'next/server';
import { connectDB } from '../../../lib/mongodb';
import { getAuthUser } from '../../../lib/jwt-auth';
import Contact from '../../../models/Contact';

// GET - Obtener todos los contactos
export async function GET(request) {
  try {
    // Verificar autenticación
    const user = await getAuthUser(request);
    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'No autorizado'
      }, { status: 401 });
    }

    await connectDB();

    const { searchParams } = new URL(request.url);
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
    } = Object.fromEntries(searchParams.entries());

    let query = { user: user.id, isArchived: false };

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
      const regex = new RegExp(search, 'i');
      query.$or = [
        { name: regex },
        { email: regex },
        { phone: regex },
        { mobile: regex },
        { tags: regex },
        { 'work.company': regex },
        { 'work.position': regex }
      ];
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
      .limit(parseInt(limit));

    // Contar total de resultados
    const total = await Contact.countDocuments(query);

    return NextResponse.json({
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
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor'
    }, { status: 500 });
  }
}

// POST - Crear nuevo contacto
export async function POST(request) {
  try {
    // Verificar autenticación
    const user = await getAuthUser(request);
    if (!user) {
      return NextResponse.json({
        success: false,
        message: 'No autorizado'
      }, { status: 401 });
    }

    await connectDB();

    const contactData = await request.json();
    
    // Asignar usuario al contacto
    contactData.user = user.id;

    // Crear nuevo contacto
    const contact = new Contact(contactData);
    await contact.save();

    return NextResponse.json({
      success: true,
      message: 'Contacto creado exitosamente',
      contact
    }, { status: 201 });

  } catch (error) {
    console.error('Error al crear contacto:', error);
    return NextResponse.json({
      success: false,
      message: 'Error interno del servidor',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    }, { status: 500 });
  }
}

