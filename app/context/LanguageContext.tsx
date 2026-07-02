'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'ar'

interface Translations {
  [key: string]: {
    en: string
    ar: string
  }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  dir: 'ltr' | 'rtl'
}

const translations: Translations = {
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.services': { en: 'Services', ar: 'الخدمات' },
  'nav.projects': { en: 'Projects', ar: 'المشاريع' },
  'nav.about': { en: 'Why Us', ar: 'لماذا نختارنا' },
  'nav.testimonials': { en: 'Testimonials', ar: 'آراء العملاء' },
  'nav.contact': { en: 'Contact', ar: 'التواصل' },
  
  'hero.title': { en: 'Professional Contracting Solutions', ar: 'حلول المقاولة الاحترافية' },
  'hero.subtitle': { en: 'Building excellence with precision, quality, and dedication', ar: 'بناء التميز بدقة وجودة والتزام' },
  'hero.cta': { en: 'Get Started', ar: 'ابدأ الآن' },
  
  'services.title': { en: 'Our Services', ar: 'خدماتنا' },
  'services.residential': { en: 'Residential Construction', ar: 'البناء السكني' },
  'services.residential.desc': { en: 'Modern homes built with attention to detail', ar: 'منازل حديثة مبنية بعناية بالتفاصيل' },
  'services.commercial': { en: 'Commercial Projects', ar: 'المشاريع التجارية' },
  'services.commercial.desc': { en: 'Large-scale commercial construction', ar: 'المقاولة التجارية بنطاق واسع' },
  'services.renovation': { en: 'Renovation & Remodeling', ar: 'التجديد و إعادة التصميم' },
  'services.renovation.desc': { en: 'Transform your space with expert renovation', ar: 'حول مساحتك مع التجديد الخبير' },
  'services.maintenance': { en: 'Maintenance Services', ar: 'خدمات الصيانة' },
  'services.maintenance.desc': { en: 'Regular upkeep for your property', ar: 'الصيانة المنتظمة لممتلكاتك' },
  
  'projects.title': { en: 'Featured Projects', ar: 'المشاريع المميزة' },
  'projects.view': { en: 'View Details', ar: 'عرض التفاصيل' },
  
  'whyus.title': { en: 'Why Choose Us', ar: 'لماذا تختارنا' },
  'whyus.experience': { en: 'Years of Experience', ar: 'سنوات من الخبرة' },
  'whyus.experience.desc': { en: '20+ years in construction industry', ar: '20+ سنة في صناعة البناء' },
  'whyus.quality': { en: 'Quality Assurance', ar: 'ضمان الجودة' },
  'whyus.quality.desc': { en: 'Premium materials and expert craftsmanship', ar: 'مواد عالية الجودة والحرفية الخبيرة' },
  'whyus.team': { en: 'Professional Team', ar: 'فريق محترف' },
  'whyus.team.desc': { en: 'Certified and experienced professionals', ar: 'متخصصون معتمدون وذوو خبرة' },
  
  'reviews.title': { en: 'Client Testimonials', ar: 'آراء العملاء' },
  'reviews.excellent': { en: 'Excellent Service', ar: 'خدمة ممتازة' },
  
  'contact.title': { en: 'Get In Touch', ar: 'تواصل معنا' },
  'contact.desc': { en: 'Have questions? We&apos;d love to hear from you.', ar: 'لديك أسئلة؟ نود أن نسمع منك.' },
  'contact.name': { en: 'Full Name', ar: 'الاسم الكامل' },
  'contact.email': { en: 'Email Address', ar: 'عنوان البريد الإلكتروني' },
  'contact.phone': { en: 'Phone Number', ar: 'رقم الهاتف' },
  'contact.message': { en: 'Message', ar: 'الرسالة' },
  'contact.submit': { en: 'Send Message', ar: 'إرسال الرسالة' },
  
  'footer.rights': { en: 'All rights reserved.', ar: 'جميع الحقوق محفوظة.' },
  'footer.contact': { en: 'Contact Us', ar: 'اتصل بنا' },
  'footer.address': { en: '123 Construction Ave, Build City, BC 12345', ar: '123 شارع البناء، مدينة البناء، BC 12345' },
  'footer.phone': { en: '+1 (555) 123-4567', ar: '+1 (555) 123-4567' },
  'footer.email': { en: 'info@buildcraft.com', ar: 'info@buildcraft.com' },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language
    if (saved) {
      setLanguageState(saved)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const t = (key: string): string => {
    return translations[key]?.[language] || key
  }

  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
