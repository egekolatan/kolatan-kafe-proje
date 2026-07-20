import React from 'react';
import { Lock, UserPlus, X } from 'lucide-react';

export default function LoginRequiredModal({ isOpen, onClose, onLoginClick, message, lang }) {
  if (!isOpen) return null;

  const isTr = lang === 'tr';

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(5px)',
        zIndex: 160,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.25s ease-out'
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: 'var(--sb-bg)',
          color: 'var(--sb-dark)',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '400px',
          padding: '30px',
          textAlign: 'center',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          border: '1px solid var(--sb-border)',
          position: 'relative',
          animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          style={{ 
            position: 'absolute', 
            top: '20px', 
            right: '20px', 
            color: 'var(--sb-text-muted)', 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            padding: '4px' 
          }}
        >
          <X size={20} />
        </button>

        {/* Pulsing Lock Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div style={{ 
            backgroundColor: 'rgba(0, 98, 65, 0.1)', 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            animation: 'pulseGreen 2s infinite'
          }}>
            <Lock size={36} style={{ color: 'var(--sb-green)' }} />
          </div>
        </div>

        <h3 style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: '800', 
          fontSize: '20px', 
          color: 'var(--sb-dark-green)', 
          margin: '0 0 12px 0' 
        }}>
          {isTr ? 'Giriş Yapmalısınız' : 'Authentication Required'}
        </h3>
        <p style={{ 
          fontSize: '14px', 
          color: 'var(--sb-text-muted)', 
          margin: '0 0 24px 0', 
          lineHeight: '1.5' 
        }}>
          {message || (isTr 
            ? 'Bu işlemi gerçekleştirebilmek için lütfen önce hesabınıza giriş yapın.' 
            : 'Please sign in to your account to perform this action.')}
        </p>

        {/* Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            className="sb-btn-solid" 
            onClick={() => {
              onLoginClick();
              onClose();
            }}
            style={{ 
              width: '100%', 
              padding: '14px', 
              borderRadius: '12px', 
              fontSize: '14px', 
              fontWeight: 'bold',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <UserPlus size={18} />
            <span>{isTr ? 'Şimdi Giriş Yap' : 'Sign In Now'}</span>
          </button>

          <button 
            onClick={onClose}
            style={{ 
              width: '100%', 
              padding: '12px', 
              borderRadius: '12px', 
              fontSize: '14px', 
              fontWeight: '600',
              background: 'none',
              border: '1px solid var(--sb-border)',
              color: 'var(--sb-text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--sb-cream)';
              e.currentTarget.style.color = 'var(--sb-dark)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--sb-text-muted)';
            }}
          >
            {isTr ? 'Kapat' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
