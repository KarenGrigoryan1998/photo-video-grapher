// ============================================
// PHOTOGRAPHER / VIDEOGRAPHER CONFIGURATION
// Edit these values to customize your landing page
// ============================================

export const photographerConfig = {
  // Basic Info
  name: 'Your Brand Name',
  logo: '',
  photographerName: {
    hy: 'Ձեր անունը',
    en: 'Your Name',
    ru: 'Ваше Имя'
  },
  
  // Contact Information
  phone: '+374 00 123 456',
  whatsapp: '+37400123456',
  email: 'info@yourphoto.am',
  
  // Location
  location: {
    hy: 'Երևան, Հայաստան',
    en: 'Yerevan, Armenia',
    ru: 'Ереван, Армения'
  },
  
  // Availability / Working Hours
  availability: {
    hy: 'Երկ-Շաբ: 09:00 - 20:00',
    en: 'Mon-Sat: 09:00 - 20:00',
    ru: 'Пн-Сб: 09:00 - 20:00'
  },
  
  // Social Media Links
  social: {
    instagram: 'https://instagram.com/yourphoto',
    facebook: 'https://facebook.com/yourphoto',
    youtube: 'https://youtube.com/@yourphoto',
    tiktok: 'https://tiktok.com/@yourphoto',
  },
  
  // WhatsApp message template
  whatsappMessage: {
    hy: 'Բարև, ցանկանում եմ ամրագրել ֆոտո/վիդեո նկարահանում',
    en: 'Hello, I would like to book a photo/video session',
    ru: 'Здравствуйте, я хотел бы записаться на фото/видео съёмку'
  },
  
  // Stats/Badges displayed in hero
  stats: {
    yearsExperience: '8+',
    projects: '500+',
    clients: '200+'
  },
  
  // Services
  services: [
    {
      id: 'photography',
      icon: 'Camera',
      title: {
        hy: 'Ֆոտո նկարահանում',
        en: 'Photography',
        ru: 'Фотография'
      },
      description: {
        hy: 'Դիմանկարներ, ապրանքային նկարահանումներ և ստեղծագործ ֆոտո՝ ձեր պատմությունը փոխանցելու համար',
        en: 'Stunning portraits, product shots, and artistic photography that captures your unique story',
        ru: 'Потрясающие портреты, предметная съёмка и художественная фотография'
      }
    },
    {
      id: 'videography',
      icon: 'Video',
      title: {
        hy: 'Վիդեո նկարահանում',
        en: 'Videography',
        ru: 'Видеосъёмка'
      },
      description: {
        hy: 'Կինեմատոգրաֆիկ վիդեո արտադրություն՝ գաղափարը կյանքի կոչելու և ազդեցիկ պատմություն ստեղծելու համար',
        en: 'Cinematic video production that brings your vision to life with compelling narratives',
        ru: 'Кинематографическое видео, которое воплощает вашу идею в жизнь'
      }
    },
    {
      id: 'events',
      icon: 'Calendar',
      title: {
        hy: 'Միջոցառումների նկարահանում',
        en: 'Event Coverage',
        ru: 'Съёмка мероприятий'
      },
      description: {
        hy: 'Հարսանիքներ, քորպորատիվ միջոցառումներ և տոնական օրեր՝ ճշգրտությամբ ու արվեստով',
        en: 'Weddings, corporate events, and special celebrations captured with precision and artistry',
        ru: 'Свадьбы, корпоративы и особые события с точностью и артистизмом'
      }
    },
    {
      id: 'editing',
      icon: 'Palette',
      title: {
        hy: 'Մոնտաժ և հետարտադրություն',
        en: 'Editing & Post-Production',
        ru: 'Монтаж и постобработка'
      },
      description: {
        hy: 'Գունային շտկում, ռետուշ և վիդեո մոնտաժ՝ կատարյալ վերջնական արդյունքի համար',
        en: 'Professional color grading, retouching, and video editing to perfect every frame',
        ru: 'Профессиональная цветокоррекция, ретушь и видеомонтаж'
      }
    }
  ],
  
  // Why Choose Us items
  whyChooseUs: [
    {
      id: 'equipment',
      icon: 'Aperture',
      title: {
        hy: 'Պրոֆեսիոնալ սարքավորում',
        en: 'Professional Equipment',
        ru: 'Профессиональное оборудование'
      },
      description: {
        hy: 'Բարձրակարգ տեսախցիկներ, օբյեկտիվներ և լուսավորություն՝ բացառիկ որակի համար',
        en: 'Top-tier cameras, lenses, and lighting for exceptional quality',
        ru: 'Лучшие камеры, объективы и освещение для исключительного качества'
      }
    },
    {
      id: 'creative',
      icon: 'Sparkles',
      title: {
        hy: 'Ստեղծագործ մոտեցում',
        en: 'Creative Approach',
        ru: 'Творческий подход'
      },
      description: {
        hy: 'Յուրահատուկ տեսլական՝ որպեսզի ձեր նյութը տարբերվի և հիշվի',
        en: 'Unique artistic vision that makes your content stand out',
        ru: 'Уникальное художественное видение для выделения вашего контента'
      }
    },
    {
      id: 'experience',
      icon: 'Award',
      title: {
        hy: 'Փորձ միջոցառումների և բրենդների հետ',
        en: 'Event & Brand Experience',
        ru: 'Опыт с брендами и событиями'
      },
      description: {
        hy: 'Տարիների փորձ՝ միջոցառումների, բրենդների և անհատական նախագծերի ոլորտում',
        en: 'Years of experience with events, brands, and personal projects',
        ru: 'Многолетний опыт работы с мероприятиями и брендами'
      }
    },
    {
      id: 'delivery',
      icon: 'Clock',
      title: {
        hy: 'Ժամանակին հանձնում',
        en: 'On-Time Delivery',
        ru: 'Своевременная доставка'
      },
      description: {
        hy: 'Արագ արդյունք՝ առանց որակի վրա զիջումների',
        en: 'Fast turnaround without compromising on quality',
        ru: 'Быстрые сроки без ущерба качеству'
      }
    }
  ],
  
  // Portfolio items (placeholder images from Unsplash)
  portfolio: [
    {
      id: 1,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop',
      category: 'events',
      title: { hy: 'Հարսանիքի օր', en: 'Wedding Day', ru: 'Свадебный день' }
    },
    {
      id: 2,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop',
      category: 'photography',
      title: { hy: 'Դիմանկար', en: 'Portrait', ru: 'Портрет' }
    },
    {
      id: 3,
      type: 'video',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop',
      category: 'videography',
      title: { hy: 'Քորպորատիվ հոլովակ', en: 'Corporate Film', ru: 'Корпоративный фильм' }
    },
    {
      id: 4,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop',
      category: 'events',
      title: { hy: 'Միջոցառման նկարահանում', en: 'Event Coverage', ru: 'Съёмка события' }
    },
    {
      id: 5,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop',
      category: 'photography',
      title: { hy: 'Նորաձևության նկարահանում', en: 'Fashion Shoot', ru: 'Модная съёмка' }
    },
    {
      id: 6,
      type: 'video',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&h=400&fit=crop',
      category: 'videography',
      title: { hy: 'Բրենդի պատմություն', en: 'Brand Story', ru: 'История бренда' }
    },
    {
      id: 7,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=600&h=400&fit=crop',
      category: 'events',
      title: { hy: 'Ծննդյան երեկույթ', en: 'Birthday Party', ru: 'День рождения' }
    },
    {
      id: 8,
      type: 'photo',
      image: 'https://images.unsplash.com/photo-1504703395950-b89145a5425b?w=600&h=400&fit=crop',
      category: 'photography',
      title: { hy: 'Ապրանքային նկարահանում', en: 'Product Shot', ru: 'Предметная съёмка' }
    }
  ],
  
  // Pricing packages (optional - can be hidden)
  showPricing: true,
  pricing: [
    {
      id: 'basic',
      name: {
        hy: 'Բազային',
        en: 'Basic',
        ru: 'Базовый'
      },
      price: {
        hy: '50,000 AMD',
        en: '$130',
        ru: '50,000 AMD'
      },
      features: {
        hy: ['1 ժամ նկարահանում', '20 մշակված լուսանկար', 'Բազային ռետուշ', 'Թվային հանձնում'],
        en: ['1 hour session', '20 edited photos', 'Basic retouching', 'Digital delivery'],
        ru: ['1 час съёмки', '20 обработанных фото', 'Базовая ретушь', 'Цифровая доставка']
      },
      popular: false
    },
    {
      id: 'standard',
      name: {
        hy: 'Ստանդարտ',
        en: 'Standard',
        ru: 'Стандарт'
      },
      price: {
        hy: '100,000 AMD',
        en: '$260',
        ru: '100,000 AMD'
      },
      features: {
        hy: ['2 ժամ նկարահանում', '50 մշակված լուսանկար', 'Ընդլայնված ռետուշ', 'Լոկացիայի ընտրություն', 'Թվային + տպագրության համար'],
        en: ['2 hour session', '50 edited photos', 'Advanced retouching', 'Location of choice', 'Digital + Print ready'],
        ru: ['2 часа съёмки', '50 обработанных фото', 'Продвинутая ретушь', 'Выбор локации', 'Цифровая + для печати']
      },
      popular: true
    },
    {
      id: 'premium',
      name: {
        hy: 'Պրեմիում',
        en: 'Premium',
        ru: 'Премиум'
      },
      price: {
        hy: '200,000 AMD',
        en: '$520',
        ru: '200,000 AMD'
      },
      features: {
        hy: ['Օրական ամբողջական նկարահանում', '100+ մշակված լուսանկար', 'Պրեմիում ռետուշ', '2-3 րոպե հոլովակ', 'Բոլոր լոկացիաները', 'Առաջնահերթ հանձնում'],
        en: ['Full day coverage', '100+ edited photos', 'Premium retouching', '2-3 minute video', 'All locations', 'Priority delivery'],
        ru: ['Съёмка целый день', '100+ обработанных фото', 'Премиум ретушь', '2-3 мин видео', 'Все локации', 'Приоритетная доставка']
      },
      popular: false
    }
  ],
  
  // Testimonials
  testimonials: [
    {
      id: 1,
      name: {
        hy: 'Աննա Կ․',
        en: 'Anna K.',
        ru: 'Анна К.'
      },
      text: {
        hy: 'Հիանալի աշխատանք։ Մեր հարսանիքի լուսանկարները պարզապես հրաշալի են։ Յուրաքանչյուր պահը փոխանցված է շատ գեղեցիկ։',
        en: 'Amazing work! The photos from our wedding are absolutely stunning. Every moment was captured beautifully.',
        ru: 'Потрясающая работа! Фотографии с нашей свадьбы просто великолепны. Каждый момент был запечатлён красиво.'
      },
      rating: 5,
      service: { hy: 'Հարսանեկան ֆոտո', en: 'Wedding Photography', ru: 'Свадебная съёмка' }
    },
    {
      id: 2,
      name: {
        hy: 'Դավիթ Գ․',
        en: 'David G.',
        ru: 'Давид Г.'
      },
      text: {
        hy: 'Պրոֆեսիոնալ, ստեղծագործ և ժամանակին հանձնում։ Մեր բրենդի հոլովակը գերազանցեց բոլոր սպասելիքները։',
        en: 'Professional, creative, and delivered on time. Our brand video exceeded all expectations.',
        ru: 'Профессионально, креативно и вовремя. Наш брендовый ролик превзошёл все ожидания.'
      },
      rating: 5,
      service: { hy: 'Բրենդային հոլովակ', en: 'Brand Video', ru: 'Брендовый ролик' }
    },
    {
      id: 3,
      name: {
        hy: 'Մարիամ Մ․',
        en: 'Maria M.',
        ru: 'Мария М.'
      },
      text: {
        hy: 'Դիմանկարային նկարահանումը շատ հարմարավետ ու հաճելի էր։ Արդյունքը գերազանցեց իմ պատկերացումները։',
        en: 'The portrait session was so comfortable and fun. The results were beyond what I imagined!',
        ru: 'Портретная съёмка была очень комфортной и весёлой. Результаты превзошли все ожидания!'
      },
      rating: 5,
      service: { hy: 'Դիմանկարային նկարահանում', en: 'Portrait Session', ru: 'Портретная съёмка' }
    },
    {
      id: 4,
      name: {
        hy: 'Ռոբերտ Ա․',
        en: 'Robert A.',
        ru: 'Роберт А.'
      },
      text: {
        hy: 'Մեր քորպորատիվ միջոցառումը նկարահանվեց անթերի։ Ունի շատ լավ աչք մանրամասների համար և աշխատում է պրոֆեսիոնալ։',
        en: 'Covered our corporate event flawlessly. Great eye for detail and very professional throughout.',
        ru: 'Провёл съёмку нашего корпоратива безупречно. Отличный глаз на детали и профессионализм.'
      },
      rating: 5,
      service: { hy: 'Միջոցառման նկարահանում', en: 'Event Coverage', ru: 'Съёмка мероприятия' }
    }
  ]
};

export default photographerConfig;
