'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import ContactForm from '../../../components/ContactForm';

export default function EditContactPage() {
  const params = useParams();
  const router = useRouter();
  const [contact, setContact] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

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

  const handleSuccess = () => {
    router.push(`/contacts/${params.id}`);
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
        <div className="flex items-center space-x-4">
          <Link
            href={`/contacts/${params.id}`}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Editar Contacto</h1>
            <p className="text-gray-600 mt-1">
              Modifica la información de {contact.name}
            </p>
          </div>
        </div>
      </div>

      {/* Formulario de Edición */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <ContactForm
          initialData={contact}
          mode="edit"
          onSuccess={handleSuccess}
          onCancel={() => router.push(`/contacts/${params.id}`)}
        />
      </div>
    </div>
  );
}
