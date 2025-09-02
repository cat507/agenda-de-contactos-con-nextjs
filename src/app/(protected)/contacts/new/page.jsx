'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import ContactForm from '@/components/ContactForm';

export default function NewContactPage() {
  const router = useRouter();

  const handleSubmit = async (formData) => {
    try {
      const response = await fetch('/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        router.push('/contacts');
      }
    } catch (error) {
      console.error('Error creating contact:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <Link
            href="/contacts"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Nuevo Contacto</h1>
            <p className="text-gray-600 mt-1">
              Agrega un nuevo contacto a tu agenda
            </p>
          </div>
        </div>
      </div>

      {/* Formulario de Nuevo Contacto */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <ContactForm
          onSubmit={handleSubmit}
          onCancel={() => router.push('/contacts')}
        />
      </div>
    </div>
  );
}
