export function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-dark-100 text-dark-700 border-dark-200',
    primary: 'bg-primary-100 text-primary-700 border-primary-200',
    success: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    danger: 'bg-red-100 text-red-700 border-red-200',
    info: 'bg-blue-100 text-blue-700 border-blue-200',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium
        border
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
