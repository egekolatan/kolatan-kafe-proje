import React from 'react';
import { Gift, Star, DollarSign, X, Award, Calendar } from 'lucide-react';

export default function PrizeModal({ isOpen, onClose, prizeData, lang }) {
  if (!isOpen || !prizeData) return null;

  const isTr = lang === 'tr';
  const { name, value, type } = prizeData;

  const getIcon = () => {
    if (type === 'balance') {
      return (
        <div style={{
          backgroundColor: 'rgba(0, 98, 65, 0.1)',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulseGreen 2s infinite',
          position: 'relative'
        }}>
          <DollarSign size={48} style={{ color: 'var(--sb-green)' }} />
        </div>
      );
    }

    if (type === 'stars') {
      return (
        <div style={{
          backgroundColor: 'rgba(255, 179, 0, 0.1)',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulseYellow 2s infinite',
          position: 'relative'
        }}>
          <Star size={48} fill="#ffb300" stroke="#ffb300" />
        </div>
      );
    }

    if (type === 'alreadySpun') {
      return (
        <div style={{
          backgroundColor: 'rgba(249, 115, 22, 0.1)',
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'pulseYellow 2s infinite',
          position: 'relative'
        }}>
          <Calendar size={44} style={{ color: '#f97316' }} />
        </div>
      );
    }

    // Default or empty (Pas)
    return (
      <div style={{
        backgroundColor: 'rgba(100, 116, 139, 0.1)',
        width: '90px',
        height: '90px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }}>
        <Award size={48} style={{ color: '#64748b' }} />
      </div>
    );
  };

  const getTitle = () => {
    if (type === 'pass') {
      return isTr ? 'Sağlık Olsun!' : 'Better Luck Next Time!';
    }
    if (type === 'alreadySpun') {
      return isTr ? 'Yarın Tekrar Deneyin!' : 'Try Again Tomorrow!';
    }
    return isTr ? 'Tebrikler, Kazandınız!' : 'Congratulations!';
  };

  const getDescription = () => {
    if (type === 'pass') {
      return isTr 
        ? 'Bugün şansınız yaver gitmedi, yarın çarkı çevirerek şansınızı tekrar deneyin!' 
        : 'Better luck tomorrow! Spin the wheel again to try your luck.';
    }

    if (type === 'alreadySpun') {
      return isTr
        ? 'Bugün şans çarkını zaten çevirdiniz. Her gün sadece 1 çevirme hakkınız bulunmaktadır.'
        : 'You have already spun the wheel today. You only get 1 spin per day.';
    }

    if (type === 'balance') {
      return isTr
        ? 'Şans çarkından kazandığınız nakit bakiye cüzdanınıza başarıyla tanımlandı.'
        : 'The cash balance you won has been successfully added to your wallet.';
    }

    return isTr
      ? 'Şans çarkından kazandığınız yıldızlar profil hesabınıza anında eklendi.'
      : 'The reward stars you won have been added to your profile rewards instantly.';
  };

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
        zIndex: 180,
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
          boxShadow: '0 20px 45px rgba(0,0,0,0.35)',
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

        {/* Dynamic Animated Icon */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '22px' }}>
          {getIcon()}
        </div>

        <h3 style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: '900', 
          fontSize: '22px', 
          color: type === 'pass' ? '#64748b' : (type === 'stars' ? '#ff9800' : 'var(--sb-dark-green)'), 
          margin: '0 0 10px 0' 
        }}>
          {getTitle()}
        </h3>
        
        <p style={{ 
          fontSize: '13.5px', 
          color: 'var(--sb-text-muted)', 
          margin: '0 0 24px 0', 
          lineHeight: '1.5' 
        }}>
          {getDescription()}
        </p>

        {/* Prize Showcase Card */}
        {type !== 'pass' && (
          <div style={{ 
            backgroundColor: 'var(--sb-cream)', 
            borderRadius: '16px', 
            padding: '16px 20px', 
            marginBottom: '24px',
            border: '1px solid var(--sb-border)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            fontWeight: '800',
            fontSize: '20px',
            color: 'var(--sb-dark)'
          }}>
            <Gift size={20} style={{ color: 'var(--sb-green)' }} />
            <span>{name}</span>
          </div>
        )}

        {/* Action Button */}
        <button 
          className="sb-btn-solid" 
          onClick={onClose}
          style={{ 
            width: '100%', 
            padding: '14px', 
            borderRadius: '12px', 
            fontSize: '14px', 
            fontWeight: 'bold',
            backgroundColor: type === 'pass' ? '#64748b' : 'var(--sb-green)',
            borderColor: type === 'pass' ? '#64748b' : 'var(--sb-green)'
          }}
        >
          {isTr ? 'Harika!' : 'Awesome!'}
        </button>
      </div>
    </div>
  );
}
