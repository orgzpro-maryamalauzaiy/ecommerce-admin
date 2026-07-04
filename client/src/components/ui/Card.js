import React from 'react';
import './Card.css';

const Card = ({
  children,
  title,
  subtitle,
  footer,
  headerActions,
  padding = 'medium',
  hoverable = false,
  bordered = true,
  shadow = 'medium',
  className = '',
  onClick,
  ...props
}) => {
  const paddingClass = `card-padding-${padding}`;
  const shadowClass = `card-shadow-${shadow}`;
  const borderedClass = bordered ? 'card-bordered' : '';
  const hoverableClass = hoverable ? 'card-hoverable' : '';
  const clickableClass = onClick ? 'card-clickable' : '';

  const cardClasses = [
    'card',
    paddingClass,
    shadowClass,
    borderedClass,
    hoverableClass,
    clickableClass,
    className
  ].filter(Boolean).join(' ');

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <div className={cardClasses} onClick={handleClick} {...props}>
      {(title || subtitle || headerActions) && (
        <div className="card-header">
          <div className="card-header-content">
            {title && <h3 className="card-title">{title}</h3>}
            {subtitle && <p className="card-subtitle">{subtitle}</p>}
          </div>
          {headerActions && (
            <div className="card-header-actions">
              {headerActions}
            </div>
          )}
        </div>
      )}

      <div className="card-body">
        {children}
      </div>

      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;