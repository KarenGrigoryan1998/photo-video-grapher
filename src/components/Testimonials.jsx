import { useTranslation } from 'react-i18next';
import { Star, Quote } from 'lucide-react';
import { photographerConfig } from '../config/photographer';

const Testimonials = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  return (
    <section id="testimonials" className="section-padding bg-dark-900">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-dark-400 text-lg max-w-2xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {photographerConfig.testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="card-dark p-8 relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-primary-500/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent-400 text-accent-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-dark-200 mb-6 leading-relaxed">
                "{testimonial.text[currentLang] || testimonial.text.en}"
              </p>

              {/* Client Info */}
              <div className="flex items-center justify-between pt-4 border-t border-dark-700">
                <div>
                  <p className="font-semibold text-white">
                    {testimonial.name[currentLang] || testimonial.name.en}
                  </p>
                  <p className="text-dark-400 text-sm">
                    {testimonial.service[currentLang] || testimonial.service.en}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
