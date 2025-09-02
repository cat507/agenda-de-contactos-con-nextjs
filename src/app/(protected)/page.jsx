'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  UserPlusIcon, 
  MagnifyingGlassIcon, 
  FunnelIcon,
  Bars3Icon,
  Squares2X2Icon,
  HeartIcon,
  ArchiveBoxIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import ContactCard from '../components/ContactCard';

export default function HomePage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' o 'list'
  const [filters, setFilters] = useState({
    search: '',
    tag: '',
    birthdayMonth: '',
    isFavorite: false,
    isArchived: false
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    pages: 0
  });

  useEffect(() => {
    fetchContacts();
  }, [filters, pagination.page]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        ...filters
      });

      const response = await fetch(`/api/contacts?${queryParams}`);
      const data = await response.json();

      if (data.success) {
        setContacts(data.contacts);
        setPagination(prev => ({
          ...prev,
          total: data.pagination.total,
          pages: data.pagination.pages
        }));
      }
    } catch (error) {
      console.error('Error fetching contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handleContactAction = async (action, contactId) => {
    try {
      const response = await fetch(`/api/contacts/${contactId}/${action}`, {
        method: 'PATCH'
      });

      if (response.ok) {
        fetchContacts();
      }
    } catch (error) {
      console.error(`Error ${action} contact:`, error);
    }
  };

  const handleDelete = async (contactId) => {
    if (confirm('¿Estás seguro de que quieres eliminar este contacto?')) {
      try {
        const response = await fetch(`/api/contacts/${contactId}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          fetchContacts();
        }
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
    }
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      tag: '',
      birthdayMonth: '',
      isFavorite: false,
      isArchived: false
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== false
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Bienvenido a tu Agenda de Contactos
            </h1>
            <p className="text-gray-600 mt-1">
              Gestiona y organiza todos tus contactos de manera eficiente
            </p>
          </div>
          <Link
            href="/contacts/new"
            className="btn-primary flex items-center gap-2"
          >
            <PlusIcon className="h-5 w-5" />
            Nuevo Contacto
          </Link>
        </div>
      </div>

      {/* Filtros y Búsqueda */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          {/* Búsqueda */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar contactos..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </div>

          {/* Filtros */}
          <div className="flex items-center gap-3">
            {/* Filtro por etiquetas */}
            <select
              value={filters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
              className="input-field"
            >
              <option value="">Todas las etiquetas</option>
              <option value="familia">Familia</option>
              <option value="trabajo">Trabajo</option>
              <option value="amigos">Amigos</option>
            </select>

            {/* Filtro por mes de cumpleaños */}
            <select
              value={filters.birthdayMonth}
              onChange={(e) => handleFilterChange('birthdayMonth', e.target.value)}
              className="input-field"
            >
              <option value="">Todos los meses</option>
              <option value="1">Enero</option>
              <option value="2">Febrero</option>
              <option value="3">Marzo</option>
              <option value="4">Abril</option>
              <option value="5">Mayo</option>
              <option value="6">Junio</option>
              <option value="7">Julio</option>
              <option value="8">Agosto</option>
              <option value="9">Septiembre</option>
              <option value="10">Octubre</option>
              <option value="11">Noviembre</option>
              <option value="12">Diciembre</option>
            </select>

            {/* Filtros de estado */}
            <div className="flex items-center gap-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.isFavorite}
                  onChange={(e) => handleFilterChange('isFavorite', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Favoritos</span>
              </label>
            </div>

            {/* Botón limpiar filtros */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-gray-800 underline"
              >
                Limpiar filtros
              </button>
            )}
          </div>

          {/* Vista */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Squares2X2Icon className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Bars3Icon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Lista de Contactos */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {contacts.length > 0 ? (
          <div className={viewMode === 'grid' ? 'p-6' : ''}>
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'divide-y divide-gray-200'
            }>
              {contacts.map((contact) => (
                <ContactCard
                  key={contact._id}
                  contact={contact}
                  viewMode={viewMode}
                  onFavorite={() => handleContactAction('favorite', contact._id)}
                  onArchive={() => handleContactAction('archive', contact._id)}
                  onDelete={() => handleDelete(contact._id)}
                />
              ))}
            </div>

            {/* Paginación */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200">
                <div className="text-sm text-gray-700">
                  Mostrando {((pagination.page - 1) * pagination.limit) + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} contactos
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                    disabled={pagination.page === 1}
                    className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Anterior
                  </button>
                  <span className="px-3 py-2 text-sm font-medium text-gray-700">
                    Página {pagination.page} de {pagination.pages}
                  </span>
                  <button
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                    disabled={pagination.page === pagination.pages}
                    className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Siguiente
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="mx-auto h-16 w-16 text-gray-400">
              <UserPlusIcon className="h-16 w-16" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              {hasActiveFilters ? 'No se encontraron contactos' : 'No hay contactos'}
            </h3>
            <p className="mt-2 text-gray-500">
              {hasActiveFilters 
                ? 'Intenta ajustar los filtros de búsqueda.'
                : 'Comienza agregando tu primer contacto para verlo aquí.'
              }
            </p>
            {!hasActiveFilters && (
              <div className="mt-6">
                <Link href="/contacts/new" className="btn-primary">
                  Agregar Contacto
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
