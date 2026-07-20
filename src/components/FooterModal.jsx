import React, { useState } from 'react';
import { X, Briefcase, Mail, Phone, MapPin, Send, ShieldCheck, FileText, CheckCircle } from 'lucide-react';

export default function FooterModal({ isOpen, onClose, type, lang }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [jobApplied, setJobApplied] = useState(null);

  if (!isOpen) return null;

  const isTr = lang === 'tr';

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
      onClose();
    }, 2500);
  };

  const handleJobApply = (jobTitle) => {
    setJobApplied(jobTitle);
    setTimeout(() => {
      setJobApplied(null);
      onClose();
    }, 2500);
  };

  // Render contents based on type
  const renderContent = () => {
    switch (type) {
      case 'careers':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div className="sb-logo-circle" style={{ backgroundColor: 'rgba(0, 98, 65, 0.1)', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                <Briefcase size={36} style={{ color: 'var(--sb-green)' }} />
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 10px 0', textAlign: 'center' }}>
              {isTr ? 'Kariyer Fırsatları' : 'Careers at Kolatan'}
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--sb-text-muted)', margin: '0 0 20px 0', textAlign: 'center', lineHeight: '1.5' }}>
              {isTr 
                ? 'İzmir Bornova\'dan yükselen bu eşsiz kahve serüveninde bizimle çalışmak ister misin? Ekibimize katıl!' 
                : 'Want to work with us in this unique coffee adventure rising from Izmir Bornova? Join our team!'}
            </p>

            {jobApplied ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '30px 0', textAlign: 'center', animation: 'scaleIn 0.3s' }}>
                <CheckCircle size={50} style={{ color: 'var(--sb-green)' }} />
                <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: 0 }}>
                  {isTr ? 'Başvurunuz Alındı!' : 'Application Received!'}
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--sb-text-muted)', margin: 0 }}>
                  {isTr 
                    ? `"${jobApplied}" pozisyonu için başvurunuz başarıyla kaydedildi. Sizinle iletişime geçeceğiz.` 
                    : `Your application for "${jobApplied}" has been submitted successfully. We will contact you.`}
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left', maxHeight: '350px', overflowY: 'auto', paddingRight: '6px' }}>
                {/* Job 1 */}
                <div style={{ padding: '16px', borderRadius: '16px', border: '1px solid var(--sb-border)', backgroundColor: 'var(--sb-cream)' }}>
                  <h4 style={{ fontWeight: 'bold', fontSize: '15px', color: 'var(--sb-dark)', margin: '0 0 4px 0' }}>
                    {isTr ? 'Uzman Barista' : 'Expert Barista'}
                  </h4>
                  <div style={{ fontSize: '11px', color: 'var(--sb-text-muted)', display: 'flex', gap: '12px', marginBottom: '8px' }}>
                    <span>📍 Bornova / Çamdibi</span>
                    <span>🕒 {isTr ? 'Tam Zamanlı' : 'Full Time'}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--sb-dark)', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                    {isTr 
                      ? 'Kahve çekirdeklerine aşkla yaklaşan, müşteri ilişkilerinde güler yüzlü ve kahve sanatında deneyimli takım arkadaşları arıyoruz.' 
                      : 'We are looking for team members who approach coffee beans with passion, are friendly in customer relations, and are experienced in latte art.'}
                  </p>
                  <button className="sb-btn-solid" onClick={() => handleJobApply(isTr ? 'Uzman Barista' : 'Expert Barista')} style={{ width: '100%', padding: '8px', fontSize: '12px', borderRadius: '8px' }}>
                    {isTr ? 'Hızlı Başvur' : 'Apply Instantly'}
                  </button>
                </div>

                {/* Job 2 */}
                <div style={{ padding: '16px', borderRadius: '16px', border: '1px solid var(--sb-border)', backgroundColor: 'var(--sb-cream)' }}>
                  <h4 style={{ fontWeight: 'bold', fontSize: '15px', color: 'var(--sb-dark)', margin: '0 0 4px 0' }}>
                    {isTr ? 'Vardiya Müdürü' : 'Shift Supervisor'}
                  </h4>
                  <div style={{ fontSize: '11px', color: 'var(--sb-text-muted)', display: 'flex', gap: '12px', marginBottom: '8px' }}>
                    <span>📍 İzmir Şubeleri</span>
                    <span>🕒 {isTr ? 'Tam Zamanlı' : 'Full Time'}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: 'var(--sb-dark)', lineHeight: '1.5', margin: '0 0 12px 0' }}>
                    {isTr 
                      ? 'Ekip yönetiminde tecrübeli, operasyonel standartları yüksek seviyede tutabilecek lider lider adayları.' 
                      : 'Candidates with leadership experience in managing teams and maintaining high operational standards.'}
                  </p>
                  <button className="sb-btn-solid" onClick={() => handleJobApply(isTr ? 'Vardiya Müdürü' : 'Shift Supervisor')} style={{ width: '100%', padding: '8px', fontSize: '12px', borderRadius: '8px' }}>
                    {isTr ? 'Hızlı Başvur' : 'Apply Instantly'}
                  </button>
                </div>
              </div>
            )}
          </>
        );

      case 'contact':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div className="sb-logo-circle" style={{ backgroundColor: 'rgba(0, 98, 65, 0.1)', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                <Mail size={36} style={{ color: 'var(--sb-green)' }} />
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 10px 0', textAlign: 'center' }}>
              {isTr ? 'İletişime Geçin' : 'Contact Us'}
            </h3>

            {formSubmitted ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '30px 0', textAlign: 'center', animation: 'scaleIn 0.3s' }}>
                <CheckCircle size={50} style={{ color: 'var(--sb-green)' }} />
                <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: 0 }}>
                  {isTr ? 'Mesajınız Gönderildi!' : 'Message Sent!'}
                </h4>
                <p style={{ fontSize: '13px', color: 'var(--sb-text-muted)', margin: 0 }}>
                  {isTr 
                    ? 'Bizimle iletişime geçtiğiniz için teşekkürler. En kısa sürede dönüş sağlayacağız.' 
                    : 'Thank you for reaching out. We will get back to you as soon as possible.'}
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                {/* Contact info grid */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', backgroundColor: 'var(--sb-cream)', padding: '16px', borderRadius: '16px', border: '1px solid var(--sb-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <MapPin size={16} style={{ color: 'var(--sb-green)' }} />
                    <span>Bornova, Çamdibi, İzmir / Türkiye</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Phone size={16} style={{ color: 'var(--sb-green)' }} />
                    <span>+90 (232) 123 45 67</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Mail size={16} style={{ color: 'var(--sb-green)' }} />
                    <span>info@kolatancoffee.com</span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleContactSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>{isTr ? 'Adınız Soyadınız' : 'Your Name'}</label>
                    <input type="text" className="sb-input" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Ege Kolatan" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>{isTr ? 'E-posta Adresiniz' : 'Your Email'}</label>
                    <input type="email" className="sb-input" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="ege@kolatan.com" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--sb-dark)' }}>{isTr ? 'Mesajınız' : 'Your Message'}</label>
                    <textarea className="sb-input" rows="3" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder={isTr ? 'Mesajınızı buraya yazın...' : 'Type your message here...'} style={{ resize: 'none', fontFamily: 'inherit' }} />
                  </div>
                  <button type="submit" className="sb-btn-solid" style={{ width: '100%', padding: '12px', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '4px' }}>
                    <Send size={16} />
                    <span>{isTr ? 'Mesajı Gönder' : 'SendMessage'}</span>
                  </button>
                </form>
              </div>
            )}
          </>
        );

      case 'privacy':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div className="sb-logo-circle" style={{ backgroundColor: 'rgba(0, 98, 65, 0.1)', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                <ShieldCheck size={36} style={{ color: 'var(--sb-green)' }} />
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 16px 0', textAlign: 'center' }}>
              {isTr ? 'Gizlilik Politikası' : 'Privacy Policy'}
            </h3>
            <div style={{ textAlign: 'left', fontSize: '13px', lineHeight: '1.6', color: 'var(--sb-dark)', maxHeight: '350px', overflowY: 'auto', paddingRight: '8px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>1. Veri Güvenliği Simülasyonu</h4>
              <p>
                Kolatan Coffee Rewards, bu web sitesinde topladığı veya sakladığı tüm cüzdan bakiyelerini, kullanıcı şifrelerini ve sipariş geçmişini yalnızca tarayıcınızın `localStorage` depolama biriminde tutar. Verileriniz hiçbir üçüncü taraf sunucuyla veya reklam ağıyla paylaşılmaz.
              </p>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>2. Toplanan Bilgiler</h4>
              <p>
                Hesabınızı oluştururken girdiğiniz e-posta adresi, kullanıcı adı ve belirlediğiniz şifre sadece cihazınızda oturum yönetimi ve simüle edilmiş cüzdan bakiyesinin güncel kalması amacıyla saklanır.
              </p>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>3. Kart Bilgileri Güvenliği</h4>
              <p>
                Cüzdan yüklemeleri sırasında girdiğiniz kart numarası, CVC veya son kullanma tarihi bilgileri hiçbir bankaya gönderilmez, veritabanına kaydedilmez veya saklanmaz. Süreç tamamen 3D Güvenli ödeme simülasyonundan ibarettir.
              </p>
            </div>
          </>
        );

      case 'terms':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
              <div className="sb-logo-circle" style={{ backgroundColor: 'rgba(0, 98, 65, 0.1)', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                <FileText size={36} style={{ color: 'var(--sb-green)' }} />
              </div>
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '22px', color: 'var(--sb-dark-green)', margin: '0 0 16px 0', textAlign: 'center' }}>
              {isTr ? 'Kullanım Koşulları' : 'Terms of Use'}
            </h3>
            <div style={{ textAlign: 'left', fontSize: '13px', lineHeight: '1.6', color: 'var(--sb-dark)', maxHeight: '350px', overflowY: 'auto', paddingRight: '8px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>1. Simülasyon Kapsamı</h4>
              <p>
                Bu web sitesi, Kolatan Coffee Rewards sadakat programının, menüsünün ve cüzdan sisteminin prototipini test etmek amacıyla oluşturulmuştur. Sitede yer alan hiçbir ürün gerçek bir satışa tabi değildir ve siparişler fiziksel olarak teslim edilmez.
              </p>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>2. Cüzdan Bakiyeleri</h4>
              <p>
                Cüzdanınızda bulunan TL bakiyeleri ve siparişlerden kazandığınız yıldızlar tamamen sanaldır. Gerçek bir para birimine dönüştürülemez, iade edilemez veya gerçek Starbucks/Kolatan şubelerinde geçerli sayılamaz.
              </p>
              <h4 style={{ fontWeight: 'bold', color: 'var(--sb-dark-green)', margin: '0' }}>3. Fikri Mülkiyet</h4>
              <p>
                Arayüzde ve tasarımlarda yer alan logo, görsel ögeler ve Starbucks esintileri eğitimsel ve portfolyo prototipleme amaçlı sunulmuştur. Tüm ticari markalar kendi sahiplerine aittir.
              </p>
            </div>
          </>
        );

      default:
        return null;
    }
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
        backdropFilter: 'blur(8px)',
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
          maxWidth: '460px',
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

        {renderContent()}

        {/* Cancel Button */}
        {(!formSubmitted && !jobApplied) && (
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
              marginTop: '20px',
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
        )}
      </div>
    </div>
  );
}
