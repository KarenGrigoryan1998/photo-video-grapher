import { useTranslation } from 'react-i18next';
import { Camera, Video, Calendar, Palette } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const iconMap = {
  Camera: Camera,
  Video: Video,
  Calendar: Calendar,
  Palette: Palette,
};

const Services = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section id="services" className="section-padding bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            {t('services.title')}
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {photographerConfig.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Camera;
            return (
              <div
                key={service.id}
                className="card-dark p-8 card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:from-primary-500/30 group-hover:to-blue-500/30 transition-all">
                  <IconComponent className="w-7 h-7 text-primary-400" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">
                  {service.title[currentLang] || service.title.en}
                </h3>
                
                <p className="text-dark-400 leading-relaxed">
                  {service.description[currentLang] || service.description.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
