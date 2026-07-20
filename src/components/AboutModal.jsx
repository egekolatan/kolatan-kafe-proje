import React from 'react';
import { X, Heart, MapPin, Award } from 'lucide-react';

export default function AboutModal({ isOpen, onClose, lang }) {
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
          maxWidth: '500px',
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

        {/* Header decoration */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
          <div style={{ 
            backgroundColor: 'rgba(0, 98, 65, 0.1)', 
            width: '70px', 
            height: '70px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            animation: 'pulseGreen 2s infinite'
          }}>
            <Award size={36} style={{ color: 'var(--sb-green)' }} />
          </div>
        </div>

        <h3 style={{ 
          fontFamily: 'var(--font-heading)', 
          fontWeight: '900', 
          fontSize: '24px', 
          color: 'var(--sb-dark-green)', 
          margin: '0 0 6px 0',
          textAlign: 'center'
        }}>
          {isTr ? 'Devasa Hikayemiz' : 'Our Epic Journey'}
        </h3>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          gap: '6px', 
          fontSize: '12px', 
          color: 'var(--sb-text-muted)', 
          marginBottom: '20px' 
        }}>
          <MapPin size={14} style={{ color: '#ef4444' }} />
          <span>Bornova, Çamdibi / İzmir</span>
        </div>

        {/* Narrative Content */}
        <div style={{ 
          textAlign: 'left', 
          fontSize: '14px', 
          lineHeight: '1.7', 
          color: 'var(--sb-dark)',
          maxHeight: '350px',
          overflowY: 'auto',
          paddingRight: '10px',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}>
          {isTr ? (
            <>
              <p style={{ fontWeight: '500', color: 'var(--sb-dark-green)', fontSize: '15px' }}>
                "İzmir'in Bornova Çamdibi semtinde başlayan o devasa hikaye..."
              </p>
              <p>
                Her şey, Çamdibi'nin o samimi, hareketli ve buram buram esnaf kültürü kokan sokaklarında başladı. Mahalle aralarında demlenen çayların, fırından yeni çıkmış sıcak boyozların yanına yakışacak, İzmir'in sıcaklığını yansıtacak eşsiz bir kahve deneyimi arayışındaydık.
              </p>
              <p>
                Bornova'nın o kendine has gençlik enerjisi ve Çamdibi'nin geleneksel dokusu bir araya geldiğinde ortaya **Kolatan Coffee** çıktı. İlk olarak küçük bir kavurma makinesi ve birkaç kaliteli çekirdekle kurduğumuz bu hayal, kısa sürede sınırları aşarak tüm şehre yayılan modern bir kahve ekosistemine dönüştü.
              </p>
              <p>
                Biz kahveyi sadece bir içecek olarak görmüyoruz; o, Çamdibi meydanındaki koyu sohbetlerin, Bornova sokaklarındaki dostlukların ve sabah güne başlarken duyulan enerjinin ta kendisi. Bugün modern teknolojiyi ve ödül sistemimizi bu köklü kültüre entegre etmekten gurur duyuyoruz.
              </p>
              <p style={{ fontStyle: 'italic', color: 'var(--sb-text-muted)', fontSize: '13px', textAlign: 'center', marginTop: '10px' }}>
                İzmir'in kalbinden, bardağınıza akan bu lezzet yolculuğunda bizimle olduğunuz için teşekkürler! ❤️
              </p>
            </>
          ) : (
            <>
              <p style={{ fontWeight: '500', color: 'var(--sb-dark-green)', fontSize: '15px' }}>
                "The epic journey that began in Bornova Çamdibi, İzmir..."
              </p>
              <p>
                It all started in the warm, lively, and culturally rich streets of Çamdibi, Bornova. Alongside the local bakeries and traditional neighborhood tea gatherings, we set out on a quest to introduce a coffee experience worthy of İzmir's unique warmth.
              </p>
              <p>
                Combining Bornova's vibrant youth energy with Çamdibi's traditional soul, **Kolatan Coffee** was born. What started as a humble dream with a tiny roaster and a handful of premium beans quickly evolved into a modern coffee ecosystem loved by the entire city.
              </p>
              <p>
                For us, coffee is not just a drink—it represents the deep conversations at Çamdibi square, the friendships built on Bornova streets, and the morning spark of energy. Today, we are proud to merge advanced digital reward experiences with our deeply rooted heritage.
              </p>
              <p style={{ fontStyle: 'italic', color: 'var(--sb-text-muted)', fontSize: '13px', textAlign: 'center', marginTop: '10px' }}>
                Thank you for being part of this delicious journey flowing straight from the heart of İzmir to your cup! ❤️
              </p>
            </>
          )}
        </div>

        {/* Close Button */}
        <button 
          className="sb-btn-solid" 
          onClick={onClose}
          style={{ 
            width: '100%', 
            padding: '12px', 
            borderRadius: '12px', 
            fontSize: '14px', 
            fontWeight: 'bold',
            marginTop: '24px',
            cursor: 'pointer'
          }}
        >
          {isTr ? 'Hikayeyi Kapat' : 'Close Story'}
        </button>
      </div>
    </div>
  );
}
