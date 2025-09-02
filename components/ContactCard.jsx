import React from 'react';
import Avatar from './ui/Avatar';
import Button from './ui/Button';
import { HeartIcon, ArchiveBoxIcon, PencilIcon, TrashIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';

const ContactCard = ({ 
  contact, 
  onEdit, 
  onDelete, 
  onToggleFavorite, 
  onToggleArchive,
  onCall,
  onEmail,
  className = '' 
}) => {
  const formatPhone = (phone) => {
    if (!phone || typeof phone !== 'string') return '';
    
    try {
      return phone.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    } catch (error) {
      console.error('Error formatting phone:', error);
      return phone; // Retornar el número original si hay error
    }
  };

  const getInitials = (name) => {
    if (!name || typeof name !== 'string') return '';
    
    try {
      return name
        .split(' ')
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, 2);
    } catch (error) {
      console.error('Error getting initials:', error);
      return '';
    }
  };

  const formatBirthday = (birthday) => {
    if (!birthday) return '';
    
    try {
      const date = new Date(birthday);
      
      // Verificar si la fecha es válida
      if (isNaN(date.getTime())) {
        return '';
      }
      
      return date.toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'long' 
      });
    } catch (error) {
      console.error('Error formatting birthday:', error);
      return '';
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 ${className}`}>
      <div className="p-4">
        {/* Header con avatar y acciones */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Avatar
              src={contact.avatar}
              alt={contact.name}
              size="lg"
              fallback={getInitials(contact.name)}
            />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                {contact.name}
                {contact.isFavorite && (
                  <HeartIcon className="w-5 h-5 text-red-500 ml-2" />
                )}
              </h3>
              {contact.work?.company && typeof contact.work.company === 'string' && (
                <p className="text-sm text-gray-600">{contact.work.company}</p>
              )}
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleFavorite(contact._id)}
              className="p-1"
            >
              <HeartIcon className={`w-4 h-4 ${contact.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onToggleArchive(contact._id)}
              className="p-1"
            >
              <ArchiveBoxIcon className={`w-4 h-4 ${contact.isArchived ? 'text-blue-500' : 'text-gray-400'}`} />
            </Button>
          </div>
        </div>

        {/* Información de contacto */}
        <div className="space-y-2 mb-4">
          {contact.email && typeof contact.email === 'string' && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <EnvelopeIcon className="w-4 h-4" />
              <span>{contact.email}</span>
            </div>
          )}
          
          {contact.phone && typeof contact.phone === 'string' && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <PhoneIcon className="w-4 h-4" />
              <span>{formatPhone(contact.phone)}</span>
            </div>
          )}
          
          {contact.mobile && typeof contact.mobile === 'string' && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <PhoneIcon className="w-4 h-4" />
              <span className="text-blue-600">{formatPhone(contact.mobile)}</span>
            </div>
          )}
        </div>

        {/* Etiquetas */}
        {contact.tags && Array.isArray(contact.tags) && contact.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {contact.tags.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {typeof tag === 'string' ? tag : String(tag)}
              </span>
            ))}
          </div>
        )}

        {/* Cumpleaños */}
        {contact.birthday && (
          <div className="text-sm text-gray-600 mb-3">
            🎂 {formatBirthday(contact.birthday)}
          </div>
        )}

        {/* Notas */}
        {contact.notes && typeof contact.notes === 'string' && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {contact.notes}
          </p>
        )}

        {/* Acciones */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex space-x-2">
            {contact.phone && typeof contact.phone === 'string' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onCall(contact.phone)}
                className="text-xs"
              >
                <PhoneIcon className="w-3 h-3 mr-1" />
                Llamar
              </Button>
            )}
            
            {contact.email && typeof contact.email === 'string' && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEmail(contact.email)}
                className="text-xs"
              >
                <EnvelopeIcon className="w-3 h-3 mr-1" />
                Email
              </Button>
            )}
          </div>
          
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(contact)}
              className="p-1 text-gray-400 hover:text-gray-600"
            >
              <PencilIcon className="w-4 h-4" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(contact._id)}
              className="p-1 text-gray-400 hover:text-red-600"
            >
              <TrashIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;

