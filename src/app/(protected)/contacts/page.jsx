'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  FunnelIcon,
  Bars3Icon,
  Squares2X2Icon,
  HeartIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import ContactCard from '@/components/ContactCard';

export default function ContactsPage() {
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

  const handleCall = (phone) => {
    window.open(`tel:${phone}`, '_self');
  };

  const handleEmail = (email) => {
    window.open(`mailto:${email}`, '_self');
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

  const months = [
    { value: '', label: 'Todos los meses' },
    { value: '1', label: 'Enero' },
    { value: '2', label: 'Febrero' },
    { value: '3', label: 'Marzo' },
    { value: '4', label: 'Abril' },
    { value: '5', label: 'Mayo' },
    { value: '6', label: 'Junio' },
    { value: '7', label: 'Julio' },
    { value: '8', label: 'Agosto' },
    { value: '9', label: 'Septiembre' },
    { value: '10', label: 'Octubre' },
    { value: '11', label: 'Noviembre' },
    { value: '12', label: 'Diciembre' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Contactos</h1>
              <p className="text-gray-600">Gestiona tu agenda de contactos</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                onClick={() => window.location.href = '/contacts/new'}
                className="flex items-center"
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Nuevo Contacto
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filtros y Búsqueda */}
        <Card className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Input
              label="Buscar"
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
              placeholder="Nombre, email, teléfono..."
              icon={<MagnifyingGlassIcon className="w-4 h-4" />}
            />
            
            <Input
              label="Etiqueta"
              value={filters.tag}
              onChange={(e) => handleFilterChange('tag', e.target.value)}
              placeholder="familia, trabajo..."
            />
            
            <select
              value={filters.birthdayMonth}
              onChange={(e) => handleFilterChange('birthdayMonth', e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {months.map(month => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
            
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.isFavorite}
                  onChange={(e) => handleFilterChange('isFavorite', e.target.checked)}
                  className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Favoritos</span>
              </label>
              
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.isArchived}
                  onChange={(e) => handleFilterChange('isArchived', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">Archivados</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              onClick={clearFilters}
              size="sm"
            >
              Limpiar Filtros
            </Button>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                {pagination.total} contactos encontrados
              </span>
              
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="p-2"
                >
                  <Squares2X2Icon className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="p-2"
                >
                  <Bars3Icon className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Lista de Contactos */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Cargando contactos...</p>
          </div>
        ) : contacts.length > 0 ? (
          <>
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-4'
            }>
              {contacts.map((contact) => (
                <ContactCard
                  key={contact._id}
                  contact={contact}
                  onEdit={() => window.location.href = `/contacts/${contact._id}/edit`}
                  onDelete={handleDelete}
                  onToggleFavorite={() => handleContactAction('favorite', contact._id)}
                  onToggleArchive={() => handleContactAction('archive', contact._id)}
                  onCall={handleCall}
                  onEmail={handleEmail}
                  className={viewMode === 'list' ? '!flex-row items-center' : ''}
                />
              ))}
            </div>

            {/* Paginación */}
            {pagination.pages > 1 && (
              <div className="mt-8 flex justify-center">
                <nav className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                    disabled={pagination.page === 1}
                  >
                    Anterior
                  </Button>
                  
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(page => (
                    <Button
                      key={page}
                      variant={pagination.page === page ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setPagination(prev => ({ ...prev, page }))}
                    >
                      {page}
                    </Button>
                  ))}
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                    disabled={pagination.page === pagination.pages}
                  >
                    Siguiente
                  </Button>
                </nav>
              </div>
            )}
          </>
        ) : (
          <Card className="text-center py-12">
            <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron contactos</h3>
            <p className="text-gray-500 mb-6">
              {Object.values(filters).some(f => f) 
                ? 'Intenta ajustar los filtros de búsqueda'
                : 'Comienza agregando tu primer contacto'
              }
            </p>
            <Button
              onClick={() => window.location.href = '/contacts/new'}
              className="flex items-center mx-auto"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Agregar Contacto
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}


