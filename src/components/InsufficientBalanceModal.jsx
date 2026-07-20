import React from 'react';
import { AlertTriangle, Wallet, ArrowRight, X } from 'lucide-react';

export default function InsufficientBalanceModal({ isOpen, onClose, total, currentBalance, onAddBalance, lang }) {
  if (!isOpen) return null;

  const isTr = lang === 'tr';
  const remaining = total - currentBalance;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(6px)',
        zIndex: 150,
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
          maxWidth: '420px',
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

        {/* Animated Warning Icon Container */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div style={{ 
            backgroundColor: 'rgba(239, 68, 68, 0.1)', 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            animation: 'pulseRed 2s infinite'
          }}>
            <AlertTriangle size={44} style={{ color: '#ef4444' }} />
          </div>
        </div>

        <h3 style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: '800', 
          fontSize: '22px', 
          color: '#ef4444', 
          margin: '0 0 10px 0' 
        }}>
          {isTr ? 'Bakiye Yetersiz!' : 'Insufficient Balance!'}
        </h3>
        <p style={{ 
          fontSize: '13px', 
          color: 'var(--sb-text-muted)', 
          margin: '0 0 24px 0', 
          lineHeight: '1.5' 
        }}>
          {isTr 
            ? 'Siparişinizi tamamlamak için cüzdanınızda yeterli bakiye bulunmamaktadır. Hızlıca bakiye yükleyerek siparişinizi tamamlayabilirsiniz.' 
            : 'You do not have enough balance in your wallet. You can quickly top up and complete your order.'}
        </p>

        {/* Balance Status Details Card */}
        <div style={{ 
          backgroundColor: 'var(--sb-cream)', 
          borderRadius: '16px', 
          padding: '20px', 
          marginBottom: '24px',
          border: '1px solid var(--sb-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          textAlign: 'left'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
            <span style={{ color: 'var(--sb-text-muted)', fontWeight: '500' }}>
              {isTr ? 'Mevcut Bakiyeniz' : 'Current Balance'}
            </span>
            <span style={{ fontWeight: '600', color: 'var(--sb-dark)', fontSize: '14px' }}>
              ₺{currentBalance.toFixed(2)}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
            <span style={{ color: 'var(--sb-text-muted)', fontWeight: '500' }}>
              {isTr ? 'Sipariş Tutarı' : 'Order Total'}
            </span>
            <span style={{ fontWeight: '600', color: 'var(--sb-dark)', fontSize: '14px' }}>
              ₺{total.toFixed(2)}
            </span>
          </div>

          <div style={{ 
            height: '1px', 
            backgroundColor: 'var(--sb-border)', 
            margin: '4px 0' 
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
            <span style={{ color: '#ef4444', fontWeight: 'bold' }}>
              {isTr ? 'Eksik Tutar' : 'Required Top-up'}
            </span>
            <span style={{ fontWeight: '800', color: '#ef4444', fontSize: '16px' }}>
              ₺{remaining.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button 
            className="sb-btn-solid" 
            onClick={() => {
              onAddBalance(remaining);
              onClose();
            }}
            style={{ 
              width: '100%', 
              padding: '14px', 
              borderRadius: '12px', 
              fontSize: '14px', 
              fontWeight: 'bold',
              backgroundColor: '#ef4444',
              borderColor: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              cursor: 'pointer'
            }}
          >
            <Wallet size={18} />
            <span>{isTr ? `₺${remaining.toFixed(2)} Yükle ve Devam Et` : `Top up ₺${remaining.toFixed(2)} & Continue`}</span>
            <ArrowRight size={16} />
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
            {isTr ? 'Vazgeç' : 'Cancel'}
          </button>
        </div>
      </div>
    </div>
  );
}
