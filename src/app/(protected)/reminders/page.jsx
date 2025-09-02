'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  CalendarDaysIcon, 
  BellIcon, 
  UserIcon,
  CakeIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

export default function RemindersPage() {
  const [birthdays, setBirthdays] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [viewMode, setViewMode] = useState('list'); // 'list' o 'calendar'

  useEffect(() => {
    fetchBirthdays();
  }, []);

  const fetchBirthdays = async () => {
    try {
      const response = await fetch('/api/contacts/birthdays');
      if (response.ok) {
        const data = await response.json();
        setBirthdays(data.birthdays || []);
      }
    } catch (error) {
      console.error('Error al cargar cumpleaños:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getMonthName = (date) => {
    return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    return new Date(year, month, 1).getDay();
  };

  const getBirthdaysForDay = (day) => {
    return birthdays.filter(contact => {
      if (!contact.birthday) return false;
      const birthday = new Date(contact.birthday);
      return birthday.getDate() === day;
    });
  };

  const getDaysUntilBirthday = (birthday) => {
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

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long'
    });
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentMonth(new Date());
  };

  if (isLoading) {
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
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <BellIcon className="h-6 w-6 text-pink-600" />
              Recordatorios de Cumpleaños
            </h1>
            <p className="text-gray-600 mt-1">
              Nunca olvides un cumpleaños importante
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

      {/* Controles de Vista */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Lista
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'calendar'
                  ? 'bg-blue-100 text-blue-700'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Calendario
            </button>
          </div>

          {viewMode === 'calendar' && (
            <div className="flex items-center space-x-4">
              <button
                onClick={goToPreviousMonth}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <h2 className="text-lg font-semibold text-gray-900 capitalize">
                {getMonthName(currentMonth)}
              </h2>
              <button
                onClick={goToNextMonth}
                className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
              <button
                onClick={goToToday}
                className="btn-secondary text-sm"
              >
                Hoy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Vista de Lista */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {birthdays.length > 0 ? (
            <div className="divide-y divide-gray-200">
              {birthdays
                .sort((a, b) => {
                  const daysA = getDaysUntilBirthday(a.birthday);
                  const daysB = getDaysUntilBirthday(b.birthday);
                  return daysA - daysB;
                })
                .map((contact) => (
                  <div key={contact._id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100">
                          <span className="text-lg font-semibold text-pink-700">
                            {contact.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">
                            {contact.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {formatDate(contact.birthday)}
                          </p>
                          {contact.email && (
                            <p className="text-sm text-gray-500">
                              {contact.email}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-pink-100 text-pink-800">
                          <CakeIcon className="h-4 w-4 mr-1" />
                          {getDaysUntilBirthday(contact.birthday)} días
                        </div>
                        <Link
                          href={`/contacts/${contact._id}`}
                          className="block text-sm text-blue-600 hover:text-blue-800 mt-2"
                        >
                          Ver contacto
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <CakeIcon className="mx-auto h-16 w-16 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">
                No hay cumpleaños próximos
              </h3>
              <p className="mt-2 text-gray-500">
                Agrega fechas de cumpleaños a tus contactos para ver recordatorios aquí.
              </p>
              <div className="mt-6">
                <Link href="/contacts/new" className="btn-primary">
                  Agregar Contacto
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Vista de Calendario */}
      {viewMode === 'calendar' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200 rounded-lg overflow-hidden">
            {/* Días de la semana */}
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map((day) => (
              <div key={day} className="bg-gray-50 p-2 text-center">
                <span className="text-sm font-medium text-gray-700">{day}</span>
              </div>
            ))}

            {/* Días del mes */}
            {Array.from({ length: getFirstDayOfMonth(currentMonth) }, (_, i) => (
              <div key={`empty-${i}`} className="bg-white p-2 min-h-[100px]"></div>
            ))}

            {Array.from({ length: getDaysInMonth(currentMonth) }, (_, i) => {
              const day = i + 1;
              const dayBirthdays = getBirthdaysForDay(day);
              const isToday = new Date().getDate() === day && 
                             new Date().getMonth() === currentMonth.getMonth() &&
                             new Date().getFullYear() === currentMonth.getFullYear();

              return (
                <div
                  key={day}
                  className={`bg-white p-2 min-h-[100px] border-l border-t ${
                    isToday ? 'bg-blue-50 border-blue-200' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${
                      isToday ? 'text-blue-700' : 'text-gray-900'
                    }`}>
                      {day}
                    </span>
                    {dayBirthdays.length > 0 && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                        {dayBirthdays.length}
                      </span>
                    )}
                  </div>
                  
                  {dayBirthdays.slice(0, 2).map((contact) => (
                    <div
                      key={contact._id}
                      className="mb-1 p-1 bg-pink-100 rounded text-xs text-pink-800 truncate"
                      title={`${contact.name} - ${formatDate(contact.birthday)}`}
                    >
                      <CakeIcon className="inline h-3 w-3 mr-1" />
                      {contact.name}
                    </div>
                  ))}
                  
                  {dayBirthdays.length > 2 && (
                    <div className="text-xs text-gray-500 text-center">
                      +{dayBirthdays.length - 2} más
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Estadísticas de Cumpleaños */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Estadísticas de Cumpleaños</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {birthdays.length}
            </div>
            <div className="text-sm text-gray-600">Total de contactos con cumpleaños</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-pink-600">
              {birthdays.filter(contact => {
                const days = getDaysUntilBirthday(contact.birthday);
                return days <= 30;
              }).length}
            </div>
            <div className="text-sm text-gray-600">Cumpleaños en los próximos 30 días</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {birthdays.filter(contact => {
                const days = getDaysUntilBirthday(contact.birthday);
                return days <= 7;
              }).length}
            </div>
            <div className="text-sm text-gray-600">Cumpleaños esta semana</div>
          </div>
        </div>
      </div>
    </div>
  );
}
