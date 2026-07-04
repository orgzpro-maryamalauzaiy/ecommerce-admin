import React, { useState } from 'react';
import './Input.css';

const Input = ({
  label,
  type = 'text',
  value,
  pattern,
  onChange,
  placeholder = '',
  error,
  helperText,
  required = false,
  disabled = false,
  readOnly = false,
  icon,
  iconPosition = 'left',
  onIconClick,
  className = '',
  name,
  id,
  ...props
}) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;

  const handleFocus = (e) => {
    setFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleBlur = (e) => {
    setFocused(false);
    if (props.onBlur) props.onBlur(e);
  };

  const getInputType = () => {
    if (type === 'password' && showPassword) {
      return 'text';
    }
    return type;
  };

  const renderIcon = () => {
    if (!icon) return null;

    const iconElement = typeof icon === 'function' ? icon() : icon;

    return (
      <button
        type="button"
        className={`input-icon ${iconPosition} ${onIconClick ? 'clickable' : ''}`}
        onClick={onIconClick}
        disabled={!onIconClick || disabled}
      >
        {iconElement}
      </button>
    );
  };

  const renderPasswordToggle = () => {
    if (type !== 'password') return null;

    return (
      <button
        type="button"
        className="input-icon right clickable"
        onClick={() => setShowPassword(!showPassword)}
        disabled={disabled}
      >
        {showPassword ? (
          <svg className="eye-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
          </svg>
        ) : (
          <svg className="eye-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        )}
      </button>
    );
  };

  return (
    <div className={`input-container ${className} ${disabled ? 'disabled' : ''} ${focused ? 'focused' : ''} ${error ? 'error' : ''}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}

      <div className="input-wrapper">
        {(icon && iconPosition === 'left') && renderIcon()}

        <input
          id={inputId}
          type={getInputType()}
          value={value}
          pattern={pattern}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          name={name}
          className="input-field"
          required={required}
          {...props}
        />

        {(icon && iconPosition === 'right') && renderIcon()}
        {renderPasswordToggle()}
      </div>

      {(error || helperText) && (
        <div className="input-feedback">
          {error && <span className="error-text">{error}</span>}
          {helperText && !error && <span className="helper-text">{helperText}</span>}
        </div>
      )}
    </div>
  );
};

export default Input;