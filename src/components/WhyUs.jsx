import { useTranslation } from 'react-i18next';
import { Aperture, Sparkles, Award, Clock } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const iconMap = {
  Aperture: Aperture,
  Sparkles: Sparkles,
  Award: Award,
  Clock: Clock,
};

const WhyUs = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section className="section-padding bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            {t('whyUs.title')}
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            {t('whyUs.subtitle')}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {photographerConfig.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon] || Aperture;
            return (
              <div
                key={item.id}
                className="text-center group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 via-blue-500/20 to-accent-500/20 flex items-center justify-center mx-auto mb-6 group-hover:from-primary-500/30 group-hover:via-blue-500/30 group-hover:to-accent-500/30 transition-all border border-primary-500/20 group-hover:border-primary-500/40">
                  <IconComponent className="w-8 h-8 text-primary-400" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title[currentLang] || item.title.en}
                </h3>
                
                <p className="text-dark-400 leading-relaxed">
                  {item.description[currentLang] || item.description.en}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
