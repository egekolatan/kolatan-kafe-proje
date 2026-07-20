import React, { useState } from 'react';
import { X, Send, Gift, CheckCircle, AlertTriangle } from 'lucide-react';

export default function GiftCardSendModal({ isOpen, onClose, cardData, currentUser, onSendSuccess, onInsufficientBalance, onLoginRequired, lang }) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState(100);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [successData, setSuccessData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !cardData) return null;

  const isTr = lang === 'tr';
  const { gradient, titleText } = cardData;

  const AMOUNTS = [50, 100, 200, 500];

  const handleSend = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!currentUser) {
      onLoginRequired(isTr ? 'Hediye gönderebilmek için lütfen önce giriş yapın.' : 'Please log in first to send a gift card.');
      onClose();
      return;
    }

    if (currentUser.balance < amount) {
      onInsufficientBalance(amount);
      onClose();
      return;
    }

    if (!recipient.trim() || !recipient.includes('@')) {
      setErrorMsg(isTr ? 'Lütfen geçerli bir e-posta adresi girin.' : 'Please enter a valid email address.');
      return;
    }

    setIsSending(true);

    // Simulate server latency
    setTimeout(() => {
      setIsSending(false);
      const giftInfo = {
        recipient,
        amount,
        message: message || (isTr ? 'Kahveler benden!' : 'Coffee is on me!'),
        cardTitle: titleText
      };
      
      // Execute parent success callback to deduct balance and save transaction
      onSendSuccess(recipient, amount, message || (isTr ? 'Kahveler benden!' : 'Coffee is on me!'), titleText);
      
      setSuccessData(giftInfo);
    }, 1800);
  };

  const handleModalClose = () => {
    setRecipient('');
    setAmount(100);
    setMessage('');
    setSuccessData(null);
    setErrorMsg('');
    onClose();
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
        backdropFilter: 'blur(6px)',
        zIndex: 140,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        animation: 'fadeIn 0.25s ease-out'
      }}
      onClick={handleModalClose}
    >
      <div 
        style={{
          backgroundColor: 'var(--sb-bg)',
          color: 'var(--sb-dark)',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '520px',
          padding: '30px',
          boxShadow: '0 20px 45px rgba(0,0,0,0.3)',
          border: '1px solid var(--sb-border)',
          position: 'relative',
          animation: 'scaleIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
          maxHeight: '90vh',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={handleModalClose} 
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

        {successData ? (
          /* SUCCESS SCREEN */
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '10px 0', animation: 'scaleIn 0.3s' }}>
            <div style={{
              backgroundColor: 'rgba(0, 98, 65, 0.1)',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              animation: 'pulseGreen 2.5s infinite'
            }}>
              <CheckCircle size={44} style={{ color: 'var(--sb-green)' }} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 10px 0' }}>
              {isTr ? 'Hediye Kartı Gönderildi!' : 'Gift Card Sent!'}
            </h3>
            
            <p style={{ fontSize: '13.5px', color: 'var(--sb-text-muted)', margin: '0 0 24px 0', lineHeight: '1.5' }}>
              {isTr 
                ? `₺${successData.amount.toFixed(2)} yüklü hediye kartınız başarıyla gönderildi. Alıcı giriş yaptığında bakiyesine yansıyacaktır.` 
                : `Your gift card loaded with ₺${successData.amount.toFixed(2)} has been sent successfully. It will reflect when they sign in.`}
            </p>

            {/* Visual Card Replica */}
            <div style={{
              background: gradient,
              borderRadius: '16px',
              width: '100%',
              maxWidth: '320px',
              height: '160px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: 'white',
              textAlign: 'left',
              boxShadow: '0 10px 20px rgba(0,0,0,0.15)',
              marginBottom: '24px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '18px', fontWeight: 'bold', letterSpacing: '2px' }}>KOLATAN®</span>
                <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.2)', padding: '3px 8px', borderRadius: '12px' }}>e-Gift Card</span>
              </div>
              <span style={{ fontSize: '13px', opacity: 0.9 }}>{titleText}</span>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <span style={{ fontSize: '10px', opacity: 0.7 }}>To: {successData.recipient}</span>
                <span style={{ fontSize: '20px', fontWeight: '900' }}>₺{successData.amount}</span>
              </div>
            </div>

            <button className="sb-btn-solid" onClick={handleModalClose} style={{ width: '100%', padding: '12px', borderRadius: '12px', fontSize: '14px', fontWeight: 'bold' }}>
              {isTr ? 'Kapat' : 'Close'}
            </button>
          </div>
        ) : (
          /* FORM / PREVIEW SCREEN */
          <>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Gift size={24} className="sb-green-icon" />
              <span>{isTr ? 'Hediye Kartı Gönder' : 'Send Gift Card'}</span>
            </h3>

            {errorMsg && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#ffebee', color: '#c62828', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', fontWeight: '500', marginBottom: '16px' }}>
                <AlertTriangle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Live Preview Card */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  background: gradient,
                  borderRadius: '16px',
                  width: '100%',
                  height: '180px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  color: 'white',
                  textAlign: 'left',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '20px', fontWeight: 'bold', letterSpacing: '2px' }}>KOLATAN®</span>
                    <span style={{ fontSize: '11px', background: 'rgba(255,255,255,0.2)', padding: '3px 8px', borderRadius: '12px' }}>e-Gift</span>
                  </div>
                  <span style={{ fontSize: '14px', opacity: 0.9 }}>{titleText}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '11px', opacity: 0.7, maxWidth: '65%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {recipient ? `${isTr ? 'Alıcı' : 'To'}: ${recipient}` : (isTr ? 'Alıcı E-posta' : 'Recipient Email')}
                    </span>
                    <span style={{ fontSize: '22px', fontWeight: '900' }}>₺{amount}</span>
                  </div>
                </div>
              </div>

              {/* Form Controls */}
              <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                
                {/* Recipient Input */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>
                    {isTr ? 'Alıcının E-posta Adresi' : 'Recipient Email Address'}
                  </label>
                  <input 
                    type="email" 
                    className="sb-input"
                    placeholder="ornek@eposta.com"
                    required
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    disabled={isSending}
                  />
                </div>

                {/* Amount Selector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>
                    {isTr ? 'Hediye Kartı Tutarı' : 'Gift Card Value'}
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                    {AMOUNTS.map((amt) => (
                      <button 
                        key={amt}
                        type="button"
                        onClick={() => setAmount(amt)}
                        style={{
                          padding: '10px 0',
                          borderRadius: '8px',
                          border: `2.5px solid ${amount === amt ? 'var(--sb-green)' : 'var(--sb-border)'}`,
                          backgroundColor: amount === amt ? 'var(--sb-cream)' : 'transparent',
                          color: 'var(--sb-dark)',
                          fontWeight: 'bold',
                          fontSize: '13px',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        disabled={isSending}
                      >
                        ₺{amt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Greeting Message */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>
                    {isTr ? 'Hediye Mesajınız (İsteğe Bağlı)' : 'Personal Message (Optional)'}
                  </label>
                  <textarea 
                    className="sb-input"
                    rows="2"
                    placeholder={isTr ? 'Doğum günün kutlu olsun, kahveler benden!' : 'Happy birthday, coffee is on me!'}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ resize: 'none', fontFamily: 'inherit' }}
                    disabled={isSending}
                  />
                </div>

                {/* Wallet Balance Status info */}
                {currentUser && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px', color: 'var(--sb-text-muted)', padding: '6px 0' }}>
                    <span>{isTr ? 'Mevcut Cüzdan Bakiyeniz:' : 'Your Wallet Balance:'} <strong>₺{currentUser.balance.toFixed(2)}</strong></span>
                  </div>
                )}

                {/* Submit button */}
                <button 
                  type="submit" 
                  className="sb-btn-solid" 
                  disabled={isSending}
                  style={{ 
                    width: '100%', 
                    padding: '14px', 
                    fontSize: '14px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '8px', 
                    marginTop: '8px',
                    cursor: 'pointer'
                  }}
                >
                  <Send size={16} />
                  <span>
                    {isSending 
                      ? (isTr ? 'Hediye Gönderiliyor...' : 'Sending Gift Card...') 
                      : (isTr ? `₺${amount} Hediye Gönder` : `Send ₺${amount} Gift`)}
                  </span>
                </button>
              </form>

            </div>
          </>
        )}
      </div>
    </div>
  );
}
