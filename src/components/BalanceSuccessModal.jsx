import React from 'react';
import { X, CheckCircle, CreditCard, Sparkles } from 'lucide-react';

export default function BalanceSuccessModal({ isOpen, onClose, loadedAmount, newBalance, lang }) {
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
        backgroundColor: 'rgba(0,0,0,0.65)',
        backdropFilter: 'blur(6px)',
        zIndex: 170,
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
          boxShadow: '0 20px 45px rgba(0,0,0,0.3)',
          border: '1px solid var(--sb-border)',
          position: 'relative',
          animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          textAlign: 'center'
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
            padding: '4px',
            zIndex: 10
          }}
        >
          <X size={20} />
        </button>

        {/* Pulsing Credit Card/Check Icon */}
        <div style={{
          backgroundColor: 'rgba(0, 98, 65, 0.1)',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px auto',
          animation: 'pulseGreen 2s infinite',
          position: 'relative'
        }}>
          <CreditCard size={40} style={{ color: 'var(--sb-green)' }} />
          <div style={{
            position: 'absolute',
            bottom: '2px',
            right: '2px',
            backgroundColor: 'var(--sb-green)',
            borderRadius: '50%',
            border: '2px solid var(--sb-bg)',
            padding: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CheckCircle size={14} style={{ color: 'white' }} />
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 10px 0' }}>
          {isTr ? 'Bakiye Yükleme Başarılı!' : 'Top-Up Successful!'}
        </h3>
        
        <p style={{ fontSize: '13.5px', color: 'var(--sb-text-muted)', margin: '0 0 24px 0', lineHeight: '1.5' }}>
          {isTr 
            ? 'Kredi kartınızdan cüzdanınıza bakiye transferi güvenli bir şekilde gerçekleştirilmiştir.' 
            : 'The balance transfer from your credit card to your wallet has been completed securely.'}
        </p>

        {/* Transaction Summary Card */}
        <div style={{
          backgroundColor: 'var(--sb-cream)',
          border: '1px solid var(--sb-border)',
          borderRadius: '16px',
          padding: '16px 20px',
          marginBottom: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--sb-text-muted)' }}>
              {isTr ? 'Yüklenen Tutar' : 'Loaded Amount'}
            </span>
            <span style={{ fontSize: '15px', fontWeight: '800', color: 'var(--sb-green)' }}>
              +₺{loadedAmount.toFixed(2)}
            </span>
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--sb-border)' }}></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--sb-text-muted)' }}>
              {isTr ? 'Güncel Cüzdan Bakiyesi' : 'Current Wallet Balance'}
            </span>
            <span style={{ fontSize: '16px', fontWeight: '900', color: 'var(--sb-dark)' }}>
              ₺{newBalance.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          className="sb-btn-solid" 
          onClick={onClose}
          style={{ 
            width: '100%', 
            padding: '13px', 
            borderRadius: '12px', 
            fontSize: '14px', 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <Sparkles size={16} />
          <span>{isTr ? 'Alışverişe Başla' : 'Start Shopping'}</span>
        </button>
      </div>
    </div>
  );
}
