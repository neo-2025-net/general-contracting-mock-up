'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { Hammer, Building2, Wrench, Lightbulb } from 'lucide-react'

const services = [
  {
    icon: Building2,
    titleKey: 'services.residential',
    descKey: 'services.residential.desc',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Hammer,
    titleKey: 'services.commercial',
    descKey: 'services.commercial.desc',
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Lightbulb,
    titleKey: 'services.renovation',
    descKey: 'services.renovation.desc',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Wrench,
    titleKey: 'services.maintenance',
    descKey: 'services.maintenance.desc',
    color: 'from-green-500 to-emerald-500',
  },
]

export function ServicesSection() {
  const { t, dir } = useLanguage()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  return (
    <section id="services" className="py-20 md:py-28 bg-white relative overflow-hidden">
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
            {t('services.title')}
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {services.map((service, idx) => {
            const Icon = service.icon
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gradient-to-br from-white to-secondary rounded-xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-border group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {t(service.titleKey)}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {t(service.descKey)}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  className="h-1 bg-accent rounded-full mt-4"
                />
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
