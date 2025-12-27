import { useTranslation } from 'react-i18next';
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Contact = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleWhatsApp = () => {
    const message = encodeURIComponent(photographerConfig.whatsappMessage[currentLang] || photographerConfig.whatsappMessage.en);
    window.open(`https://wa.me/${photographerConfig.whatsapp}?text=${message}`, '_blank');
  };

  const contactItems = [
    {
      icon: Phone,
      label: t('contact.phone'),
      value: photographerConfig.phone,
      href: `tel:${photographerConfig.phone}`,
    },
    {
      icon: MessageCircle,
      label: t('contact.whatsapp'),
      value: 'WhatsApp',
      action: handleWhatsApp,
    },
    {
      icon: MapPin,
      label: t('contact.location'),
      value: photographerConfig.location[currentLang] || photographerConfig.location.en,
    },
    {
      icon: Clock,
      label: t('contact.hours'),
      value: photographerConfig.availability[currentLang] || photographerConfig.availability.en,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contactItems.map((item, index) => (
            <div
              key={index}
              className="card-dark p-6 text-center group cursor-pointer"
              onClick={item.action || (item.href ? () => window.open(item.href) : undefined)}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4 group-hover:from-primary-500/30 group-hover:to-blue-500/30 transition-all">
                <item.icon className="w-7 h-7 text-primary-400" />
              </div>
              
              <p className="text-dark-400 text-sm mb-1">{item.label}</p>
              <p className="text-white font-semibold">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Main CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button
            onClick={handleWhatsApp}
            className="btn-primary text-base px-8 py-4"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            {t('contact.sendMessage')}
          </button>
          
          <a
            href={`tel:${photographerConfig.phone}`}
            className="btn-secondary text-base px-8 py-4"
          >
            <Phone className="w-5 h-5 mr-2" />
            {photographerConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
