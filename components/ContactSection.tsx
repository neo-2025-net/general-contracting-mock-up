'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'

export function ContactSection() {
  const { t, dir } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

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

  const contactMethods = [
    {
      icon: MapPin,
      title: 'Address',
      content: t('footer.address'),
    },
    {
      icon: Phone,
      title: 'Phone',
      content: t('footer.phone'),
    },
    {
      icon: Mail,
      title: 'Email',
      content: t('footer.email'),
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('contact.desc')}
          </p>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, idx) => {
            const Icon = method.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-secondary rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">{method.title}</h3>
                <p className="text-muted-foreground">{method.content}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Form Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          <motion.div variants={itemVariants} className={dir === 'rtl' ? 'lg:order-2' : ''}>
            <h3 className="text-2xl font-bold text-primary mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                name="name"
                placeholder={t('contact.name')}
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-accent outline-none transition-colors duration-300 bg-secondary"
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                name="email"
                placeholder={t('contact.email')}
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-accent outline-none transition-colors duration-300 bg-secondary"
              />

              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="tel"
                name="phone"
                placeholder={t('contact.phone')}
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-accent outline-none transition-colors duration-300 bg-secondary"
              />

              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                name="message"
                placeholder={t('contact.message')}
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border-2 border-border focus:border-accent outline-none transition-colors duration-300 bg-secondary resize-none"
              />

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-accent text-white hover:shadow-lg'
                }`}
              >
                {submitted ? '✓ Message Sent!' : t('contact.submit')}
              </motion.button>
            </form>
          </motion.div>

          {/* Image */}
          <motion.div
            variants={itemVariants}
            className={`relative rounded-2xl overflow-hidden h-96 lg:h-auto ${dir === 'rtl' ? 'lg:order-1' : ''}`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/40 z-10" />
            <div className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <div className="text-center text-white">
                <Mail className="w-24 h-24 mx-auto mb-4 opacity-50" />
                <p className="text-xl font-semibold">Ready to start your project?</p>
                <p className="text-white/80 mt-2">Let&apos;s talk about your vision</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
