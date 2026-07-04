import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({
  size = 'medium',
  color = 'primary',
  fullPage = false,
  text,
  className = ''
}) => {
  const sizeClass = `spinner-${size}`;
  const colorClass = `spinner-${color}`;
  const fullPageClass = fullPage ? 'full-page' : '';

  const spinnerClasses = [
    'spinner-container',
    sizeClass,
    colorClass,
    fullPageClass,
    className
  ].filter(Boolean).join(' ');

  if (fullPage) {
    return (
      <div className="full-page-overlay">
        <div className={spinnerClasses}>
          <div className="spinner" />
          {text && <p className="spinner-text">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={spinnerClasses}>
      <div className="spinner" />
      {text && <p className="spinner-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;