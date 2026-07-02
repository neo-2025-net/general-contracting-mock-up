'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { Share2, MessageCircle, Heart, Briefcase } from 'lucide-react'

export function Footer() {
  const { t, dir } = useLanguage()

  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const socialLinks = [
    { icon: Share2, href: '#', label: 'Facebook' },
    { icon: MessageCircle, href: '#', label: 'Twitter' },
    { icon: Heart, href: '#', label: 'Instagram' },
    { icon: Briefcase, href: '#', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12"
        >
          {/* About */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">BC</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">BuildCraft</h3>
                <p className="text-xs text-white/60">Contracting</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Professional contracting solutions for residential and commercial projects. Built with quality, precision, and dedication.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['nav.home', 'nav.services', 'nav.projects', 'nav.contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const href = item === 'nav.home' ? '#home' : `#${item.split('.')[1]}`
                      const element = document.querySelector(href)
                      element?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="text-white/70 hover:text-accent transition-colors duration-300"
                  >
                    {t(item)}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-lg mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3 text-white/70">
              <li className="text-sm">{t('footer.address')}</li>
              <li className="text-sm">{t('footer.phone')}</li>
              <li className="text-sm">{t('footer.email')}</li>
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors duration-300"
                  title={label}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/60 text-sm"
        >
          <p>
            © {currentYear} BuildCraft. {t('footer.rights')}
          </p>
          <div className="flex gap-6">
            <button className="hover:text-white transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-white transition-colors">
              Terms of Service
            </button>
          </div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </footer>
  )
}
