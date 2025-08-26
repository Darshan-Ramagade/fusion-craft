import React from 'react';
import './Overlay.css';

const Overlay = ({ 
  children, 
  opacity = 0.5, 
  blur = false, 
  className = '', 
  onClick,
  zIndex = 10,
  variant = 'default',
  animated = false
}) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'gradient':
        return 'overlay gradient';
      case 'glass':
        return 'overlay glass';
      case 'dark':
        return 'overlay dark';
      case 'light':
        return 'overlay light';
      default:
        return 'overlay';
    }
  };

  const getAnimationClass = () => {
    return animated ? 'fade-in' : '';
  };

  const overlayStyle = {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: variant === 'default' ? `rgba(0, 0, 0, ${opacity})` : 'transparent',
    backdropFilter: blur ? 'blur(4px)' : 'none',
    zIndex: zIndex,
    cursor: onClick ? 'pointer' : 'default'
  };

  return (
    <div 
      className={`${getVariantClass()} ${getAnimationClass()} ${className}`}
      style={overlayStyle}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Overlay; 