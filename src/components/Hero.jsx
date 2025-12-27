import { useTranslation } from 'react-i18next';
import { Phone, Camera, MessageCircle } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Hero = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-dark-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&h=1080&fit=crop"
          alt="Photography Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950 via-dark-950/95 to-dark-950/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-dark-950/50" />
      </div>

      {/* Gradient Accent Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-500/20 rounded-full filter blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-500/15 rounded-full filter blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-accent-500/15 rounded-full filter blur-[100px]" />
      </div>

      <div className="container-custom relative z-10 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/10 border border-primary-500/30 rounded-full mb-8 animate-fade-in-up">
            <Camera className="w-4 h-4 text-primary-400" />
            <span className="text-sm font-medium text-primary-400">Photo & Video</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-6 animate-fade-in-up leading-tight">
            <span className="gradient-text">{t('hero.headline')}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-dark-300 mb-10 max-w-2xl animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {t('hero.subheadline')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={handleWhatsApp}
              className="btn-primary text-base px-8 py-4 group"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {t('hero.bookSession')}
            </button>
            
            <a
              href={`tel:${photographerConfig.phone}`}
              className="btn-secondary text-base px-8 py-4"
            >
              <Phone className="w-5 h-5 mr-2" />
              {t('hero.callNow')}
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-xl animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-black gradient-text">{photographerConfig.stats.yearsExperience}</div>
            <div className="text-dark-400 text-sm mt-1">{t('hero.badges.yearsExperience')}</div>
          </div>
          <div className="text-center border-x border-dark-700">
            <div className="text-3xl md:text-5xl font-black gradient-text">{photographerConfig.stats.projects}</div>
            <div className="text-dark-400 text-sm mt-1">{t('hero.badges.projects')}</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-5xl font-black gradient-text">{photographerConfig.stats.clients}</div>
            <div className="text-dark-400 text-sm mt-1">{t('hero.badges.clients')}</div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  );
};

export default Hero;
