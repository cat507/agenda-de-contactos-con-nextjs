import React, { useState, useEffect } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';
import Card from './ui/Card';

const ContactForm = ({ 
  contact = null, 
  onSubmit, 
  onCancel, 
  loading = false 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    mobile: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    },
    birthday: '',
    notes: '',
    tags: '',
    work: {
      company: '',
      position: '',
      workEmail: '',
      workPhone: ''
    },
    social: {
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
      whatsapp: ''
    }
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name || '',
        email: contact.email || '',
        phone: contact.phone || '',
        mobile: contact.mobile || '',
        address: {
          street: contact.address?.street || '',
          city: contact.address?.city || '',
          state: contact.address?.state || '',
          zipCode: contact.address?.zipCode || '',
          country: contact.address?.country || ''
        },
        birthday: contact.birthday ? new Date(contact.birthday).toISOString().split('T')[0] : '',
        notes: contact.notes || '',
        tags: contact.tags ? contact.tags.join(', ') : '',
        work: {
          company: contact.work?.company || '',
          position: contact.work?.position || '',
          workEmail: contact.work?.workEmail || '',
          workPhone: contact.work?.workPhone || ''
        },
        social: {
          facebook: contact.social?.facebook || '',
          twitter: contact.social?.twitter || '',
          instagram: contact.social?.instagram || '',
          linkedin: contact.social?.linkedin || '',
          whatsapp: contact.social?.whatsapp || ''
        }
      });
    }
  }, [contact]);

  const handleChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
    
    // Limpiar error del campo
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (formData.work.workEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.work.workEmail)) {
      newErrors.workEmail = 'Email de trabajo inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Preparar datos para envío
    const submitData = {
      ...formData,
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(Boolean) : [],
      birthday: formData.birthday ? new Date(formData.birthday) : null
    };

    onSubmit(submitData);
  };

  return (
    <Card title={contact ? 'Editar Contacto' : 'Nuevo Contacto'} className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Información básica */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Nombre completo"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            error={errors.name}
            required
            fullWidth
          />
          
          <Input
            label="Email personal"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
            fullWidth
          />
          
          <Input
            label="Teléfono fijo"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            fullWidth
          />
          
          <Input
            label="Teléfono móvil"
            value={formData.mobile}
            onChange={(e) => handleChange('mobile', e.target.value)}
            fullWidth
          />
        </div>

        {/* Dirección */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">Dirección</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Calle"
              value={formData.address.street}
              onChange={(e) => handleChange('address.street', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Ciudad"
              value={formData.address.city}
              onChange={(e) => handleChange('address.city', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Estado/Provincia"
              value={formData.address.state}
              onChange={(e) => handleChange('address.state', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Código Postal"
              value={formData.address.zipCode}
              onChange={(e) => handleChange('address.zipCode', e.target.value)}
              fullWidth
            />
            
            <Input
              label="País"
              value={formData.address.country}
              onChange={(e) => handleChange('address.country', e.target.value)}
              fullWidth
            />
          </div>
        </div>

        {/* Información personal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Fecha de cumpleaños"
            type="date"
            value={formData.birthday}
            onChange={(e) => handleChange('birthday', e.target.value)}
            fullWidth
          />
          
          <Input
            label="Etiquetas (separadas por comas)"
            value={formData.tags}
            onChange={(e) => handleChange('tags', e.target.value)}
            placeholder="familia, trabajo, amigos"
            fullWidth
          />
        </div>

        {/* Información laboral */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">Información Laboral</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Empresa"
              value={formData.work.company}
              onChange={(e) => handleChange('work.company', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Cargo"
              value={formData.work.position}
              onChange={(e) => handleChange('work.position', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Email de trabajo"
              type="email"
              value={formData.work.workEmail}
              onChange={(e) => handleChange('work.workEmail', e.target.value)}
              error={errors.workEmail}
              fullWidth
            />
            
            <Input
              label="Teléfono de trabajo"
              value={formData.work.workPhone}
              onChange={(e) => handleChange('work.workPhone', e.target.value)}
              fullWidth
            />
          </div>
        </div>

        {/* Redes sociales */}
        <div className="space-y-4">
          <h4 className="text-md font-medium text-gray-900">Redes Sociales</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Facebook"
              value={formData.social.facebook}
              onChange={(e) => handleChange('social.facebook', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Twitter"
              value={formData.social.twitter}
              onChange={(e) => handleChange('social.twitter', e.target.value)}
              fullWidth
            />
            
            <Input
              label="Instagram"
              value={formData.social.instagram}
              onChange={(e) => handleChange('social.instagram', e.target.value)}
              fullWidth
            />
            
            <Input
              label="LinkedIn"
              value={formData.social.linkedin}
              onChange={(e) => handleChange('social.linkedin', e.target.value)}
              fullWidth
            />
            
            <Input
              label="WhatsApp"
              value={formData.social.whatsapp}
              onChange={(e) => handleChange('social.whatsapp', e.target.value)}
              fullWidth
            />
          </div>
        </div>

        {/* Notas */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notas
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={3}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Información adicional sobre el contacto..."
          />
        </div>

        {/* Botones de acción */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </Button>
          
          <Button
            type="submit"
            loading={loading}
            disabled={loading}
          >
            {contact ? 'Actualizar' : 'Crear'} Contacto
          </Button>
        </div>
      </form>
    </Card>
  );
};

export default ContactForm;

