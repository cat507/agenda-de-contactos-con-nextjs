import React from 'react';

const Avatar = ({ 
  src, 
  alt, 
  size = 'md', 
  fallback,
  className = '',
  ...props 
}) => {
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
    '2xl': 'w-20 h-20 text-xl'
  };

  const baseClasses = 'inline-block rounded-full bg-gray-100 flex items-center justify-center font-medium text-gray-600 overflow-hidden';
  const classes = `${baseClasses} ${sizes[size]} ${className}`;

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={classes}
        {...props}
      />
    );
  }

  // Fallback con iniciales o icono
  if (fallback) {
    return (
      <div className={classes} {...props}>
        {fallback}
      </div>
    );
  }

  // Fallback por defecto
  return (
    <div className={classes} {...props}>
      <svg className="w-full h-full text-gray-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8c0 2.208-1.79 4-3.998 4-2.208 0-3.998-1.792-3.998-4s1.79-4 3.998-4c2.208 0 3.998 1.792 3.998 4z" />
      </svg>
    </div>
  );
};

export default Avatar;
