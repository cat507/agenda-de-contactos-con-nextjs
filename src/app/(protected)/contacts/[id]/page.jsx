'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  UserIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon, 
  CalendarDaysIcon,
  StarIcon,
  ArchiveBoxIcon,
  PencilIcon,
  TrashIcon,
  ArrowLeftIcon,
  CakeIcon,
  BuildingOfficeIcon,
  GlobeAltIcon,
  ChatBubbleLeftRightIcon
} from '@heroicons/react/24/outline';

export default function ContactDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [contact, setContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (params.id) {
      fetchContact();
    }
  }, [params.id]);

  const fetchContact = async () => {
    try {
      const response = await fetch(`/api/contacts/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setContact(data.contact);
      } else {
        router.push('/contacts');
      }
    } catch (error) {
      console.error('Error al cargar el contacto:', error);
      router.push('/contacts');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = async () => {
    try {
      const response = await fetch(`/api/contacts/${params.id}/favorite`, {
        method: 'PATCH'
      });
      if (response.ok) {
        setContact(prev => ({
          ...prev,
          isFavorite: !prev.isFavorite
        }));
      }
    } catch (error) {
      console.error('Error al cambiar favorito:', error);
    }
  };

  const toggleArchive = async () => {
    try {
      const response = await fetch(`/api/contacts/${params.id}/archive`, {
        method: 'PATCH'
      });
      if (response.ok) {
        setContact(prev => ({
          ...prev,
          isArchived: !prev.isArchived
        }));
      }
    } catch (error) {
      console.error('Error al archivar:', error);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/contacts/${params.id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        router.push('/contacts');
      }
    } catch (error) {
      console.error('Error al eliminar:', error);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No especificado';
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getDaysUntilBirthday = (birthday) => {
    if (!birthday) return null;
    const today = new Date();
    const nextBirthday = new Date(birthday);
    nextBirthday.setFullYear(today.getFullYear());
    
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    const diffTime = nextBirthday - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!contact) {
    return (
      <div className="text-center py-12">
        <h2 className="text-lg font-medium text-gray-900">Contacto no encontrado</h2>
        <Link href="/contacts" className="btn-primary mt-4">
          Volver a Contactos
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link
              href="/contacts"
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeftIcon className="h-5 w-5" />
            </Link>
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <span className="text-2xl font-bold text-blue-700">
                {contact.name.charAt(0)}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{contact.name}</h1>
              <div className="flex items-center space-x-4 mt-2">
                {contact.isFavorite && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                    <StarIcon className="h-3 w-3 mr-1" />
                    Favorito
                  </span>
                )}
                {contact.isArchived && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    <ArchiveBoxIcon className="h-3 w-3 mr-1" />
                    Archivado
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleFavorite}
              className={`p-2 rounded-lg transition-colors ${
                contact.isFavorite
                  ? 'text-yellow-600 bg-yellow-100 hover:bg-yellow-200'
                  : 'text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
              }`}
            >
              <StarIcon className="h-5 w-5" />
            </button>
            
            <button
              onClick={toggleArchive}
              className={`p-2 rounded-lg transition-colors ${
                contact.isArchived
                  ? 'text-gray-600 bg-gray-100 hover:bg-gray-200'
                  : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ArchiveBoxIcon className="h-5 w-5" />
            </button>
            
            <Link
              href={`/contacts/${params.id}/edit`}
              className="btn-secondary flex items-center gap-2"
            >
              <PencilIcon className="h-4 w-4" />
              Editar
            </Link>
            
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="btn-danger flex items-center gap-2"
            >
              <TrashIcon className="h-4 w-4" />
              Eliminar
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Información Principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Información de Contacto */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <UserIcon className="h-5 w-5 text-blue-600" />
              Información de Contacto
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contact.email && (
                <div className="flex items-center space-x-3">
                  <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Email</p>
                    <a 
                      href={`mailto:${contact.email}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}
              
              {contact.phone && (
                <div className="flex items-center space-x-3">
                  <PhoneIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Teléfono</p>
                    <a 
                      href={`tel:${contact.phone}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>
              )}
              
              {contact.address && (
                <div className="flex items-start space-x-3">
                  <MapPinIcon className="h-5 w-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Dirección</p>
                    <div className="text-gray-900">
                      {contact.address.street && <p>{contact.address.street}</p>}
                      {contact.address.city && contact.address.state && (
                        <p>{contact.address.city}, {contact.address.state}</p>
                      )}
                      {contact.address.zipCode && contact.address.country && (
                        <p>{contact.address.zipCode}, {contact.address.country}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
              
              {contact.birthday && (
                <div className="flex items-center space-x-3">
                  <CalendarDaysIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Cumpleaños</p>
                    <p className="text-gray-900">{formatDate(contact.birthday)}</p>
                    {getDaysUntilBirthday(contact.birthday) !== null && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-800 mt-1">
                        <CakeIcon className="h-3 w-3 mr-1" />
                        {getDaysUntilBirthday(contact.birthday)} días
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Información Laboral */}
          {contact.work && (contact.work.company || contact.work.position) && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BuildingOfficeIcon className="h-5 w-5 text-green-600" />
                Información Laboral
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contact.work.company && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Empresa</p>
                    <p className="text-gray-900">{contact.work.company}</p>
                  </div>
                )}
                {contact.work.position && (
                  <div>
                    <p className="text-sm font-medium text-gray-700">Cargo</p>
                    <p className="text-gray-900">{contact.work.position}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Redes Sociales */}
          {contact.social && Object.values(contact.social).some(val => val) && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <GlobeAltIcon className="h-5 w-5 text-purple-600" />
                Redes Sociales
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contact.social.linkedin && (
                  <a
                    href={contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-sm">in</span>
                    </div>
                    <span className="text-blue-700 font-medium">LinkedIn</span>
                  </a>
                )}
                {contact.social.twitter && (
                  <a
                    href={contact.social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-sm">𝕏</span>
                    </div>
                    <span className="text-blue-700 font-medium">Twitter</span>
                  </a>
                )}
                {contact.social.instagram && (
                  <a
                    href={contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded flex items-center justify-center">
                      <span className="text-white font-bold text-sm">📷</span>
                    </div>
                    <span className="text-pink-700 font-medium">Instagram</span>
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Notas */}
          {contact.notes && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ChatBubbleLeftRightIcon className="h-5 w-5 text-gray-600" />
                Notas
              </h2>
              <p className="text-gray-700 whitespace-pre-wrap">{contact.notes}</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Etiquetas */}
          {contact.tags && contact.tags.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Etiquetas</h3>
              <div className="flex flex-wrap gap-2">
                {contact.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Información del Sistema */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Información del Sistema</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Creado:</span>
                <span className="text-gray-900">
                  {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString('es-ES') : 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Actualizado:</span>
                <span className="text-gray-900">
                  {contact.updatedAt ? new Date(contact.updatedAt).toLocaleDateString('es-ES') : 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Acciones Rápidas */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Acciones Rápidas</h3>
            <div className="space-y-3">
              <Link
                href={`/contacts/${params.id}/edit`}
                className="w-full btn-secondary flex items-center justify-center gap-2"
              >
                <PencilIcon className="h-4 w-4" />
                Editar Contacto
              </Link>
              
              <button
                onClick={toggleFavorite}
                className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-colors ${
                  contact.isFavorite
                    ? 'bg-yellow-100 border-yellow-300 text-yellow-800 hover:bg-yellow-200'
                    : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <StarIcon className="h-4 w-4" />
                {contact.isFavorite ? 'Quitar Favorito' : 'Marcar Favorito'}
              </button>
              
              <button
                onClick={toggleArchive}
                className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-colors ${
                  contact.isArchived
                    ? 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                    : 'bg-orange-100 border-orange-300 text-orange-800 hover:bg-orange-200'
                }`}
              >
                <ArchiveBoxIcon className="h-4 w-4" />
                {contact.isArchived ? 'Desarchivar' : 'Archivar'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de Confirmación de Eliminación */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Confirmar Eliminación
            </h3>
            <p className="text-gray-600 mb-6">
              ¿Estás seguro de que quieres eliminar el contacto "{contact.name}"? Esta acción no se puede deshacer.
            </p>
            <div className="flex items-center justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn-secondary"
                disabled={isDeleting}
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                className="btn-danger flex items-center gap-2"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Eliminando...
                  </>
                ) : (
                  <>
                    <TrashIcon className="h-4 w-4" />
                    Eliminar
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
