import React from 'react';
import { X, Gift, CheckCircle, Mail, MessageSquare } from 'lucide-react';

export default function GiftReceivedModal({ isOpen, onClose, gifts, lang }) {
  if (!isOpen || !gifts || gifts.length === 0) return null;

  const isTr = lang === 'tr';
  
  // Calculate total amount received
  const totalAmount = gifts.reduce((sum, g) => sum + g.amount, 0);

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
          maxWidth: '460px',
          padding: '30px',
          boxShadow: '0 20px 45px rgba(0,0,0,0.3)',
          border: '1px solid var(--sb-border)',
          position: 'relative',
          animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          maxHeight: '85vh',
          overflowY: 'auto',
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

        {/* Gift Icon Header */}
        <div style={{
          backgroundColor: 'rgba(230, 92, 131, 0.1)',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px auto',
          animation: 'pulseYellow 2s infinite'
        }}>
          <Gift size={44} style={{ color: '#e65c83' }} />
        </div>

        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '24px', color: 'var(--sb-dark-green)', margin: '0 0 8px 0' }}>
          {isTr ? 'Sana Bir Hediye Geldi! 🎉' : 'You Received a Gift! 🎉'}
        </h3>
        
        <p style={{ fontSize: '13.5px', color: 'var(--sb-text-muted)', margin: '0 0 24px 0', lineHeight: '1.5' }}>
          {isTr 
            ? 'Bir arkadaşın senin için cüzdanına hediye bakiyesi gönderdi. Gelen hediye cüzdanına başarıyla aktarıldı!'
            : 'A friend has sent you a gift balance to your wallet. It has been successfully added!'}
        </p>

        {/* Gift Details Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '26px' }}>
          {gifts.map((gift, idx) => (
            <div 
              key={idx}
              style={{
                backgroundColor: 'var(--sb-cream)',
                borderRadius: '16px',
                padding: '18px',
                border: '1px solid var(--sb-border)',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                    {isTr ? 'GÖNDEREN' : 'SENDER'}
                  </span>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--sb-dark)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Mail size={14} style={{ color: 'var(--sb-green)' }} />
                    {gift.senderName} ({gift.senderEmail})
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '2px' }}>
                    {isTr ? 'TUTAR' : 'VALUE'}
                  </span>
                  <span style={{ fontSize: '18px', fontWeight: '900', color: 'var(--sb-green)' }}>
                    +₺{gift.amount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Message Note */}
              <div style={{ 
                backgroundColor: 'var(--sb-bg)', 
                borderRadius: '10px', 
                padding: '10px 12px', 
                borderLeft: '3px solid #e65c83',
                fontSize: '13px',
                color: 'var(--sb-dark)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px'
              }}>
                <MessageSquare size={14} style={{ color: '#e65c83', marginTop: '2px', flexShrink: 0 }} />
                <span style={{ fontStyle: 'italic' }}>"{gift.message}"</span>
              </div>

              {/* Card Title Label */}
              <span style={{ display: 'block', textAlign: 'right', fontSize: '11px', color: 'var(--sb-text-muted)', marginTop: '8px' }}>
                Theme: <strong>{gift.cardTitle}</strong>
              </span>
            </div>
          ))}
        </div>

        {/* Total Summary */}
        <div style={{
          borderTop: '2px dashed var(--sb-border)',
          paddingTop: '16px',
          marginBottom: '24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--sb-dark)' }}>
            {isTr ? 'Toplam Yüklenen Tutar:' : 'Total Loaded Balance:'}
          </span>
          <span style={{ fontSize: '22px', fontWeight: '900', color: 'var(--sb-dark-green)' }}>
            ₺{totalAmount.toFixed(2)}
          </span>
        </div>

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
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
        >
          <CheckCircle size={18} />
          <span>{isTr ? 'Harika, Teşekkürler!' : 'Awesome, Thanks!'}</span>
        </button>
      </div>
    </div>
  );
}
