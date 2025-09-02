'use client';

import { useState } from 'react';
import { FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function FiltersPanel({ 
  filters, 
  onFiltersChange, 
  availableTags = [],
  className = "" 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      tag: '',
      birthdayMonth: '',
      isFavorite: false,
      isArchived: false
    });
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== '' && value !== false
  );

  return (
    <div className={className}>
      {/* Botón para abrir/cerrar filtros */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="btn-secondary flex items-center gap-2"
      >
        <FunnelIcon className="h-4 w-4" />
        Filtros
        {hasActiveFilters && (
          <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-600 text-white text-xs rounded-full">
            {Object.values(filters).filter(v => v !== '' && v !== false).length}
          </span>
        )}
      </button>

      {/* Panel de filtros */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4 z-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Filtros</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Filtro por etiquetas */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Etiqueta
              </label>
              <select
                value={filters.tag}
                onChange={(e) => handleFilterChange('tag', e.target.value)}
                className="input-field w-full"
              >
                <option value="">Todas las etiquetas</option>
                {availableTags.map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
            </div>

            {/* Filtro por mes de cumpleaños */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mes de Cumpleaños
              </label>
              <select
                value={filters.birthdayMonth}
                onChange={(e) => handleFilterChange('birthdayMonth', e.target.value)}
                className="input-field w-full"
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
            </div>

            {/* Filtros de estado */}
            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  id="favorite"
                  type="checkbox"
                  checked={filters.isFavorite}
                  onChange={(e) => handleFilterChange('isFavorite', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="favorite" className="ml-2 block text-sm text-gray-700">
                  Solo favoritos
                </label>
              </div>

              <div className="flex items-center">
                <input
                  id="archived"
                  type="checkbox"
                  checked={filters.isArchived}
                  onChange={(e) => handleFilterChange('isArchived', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="archived" className="ml-2 block text-sm text-gray-700">
                  Incluir archivados
                </label>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={clearFilters}
                className="text-sm text-gray-600 hover:text-gray-800"
              >
                Limpiar filtros
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="btn-primary text-sm"
              >
                Aplicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

