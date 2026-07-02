'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { Award, Users, Zap, Shield } from 'lucide-react'
import Image from 'next/image'

const reasons = [
  {
    icon: Award,
    titleKey: 'whyus.experience',
    descKey: 'whyus.experience.desc',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    titleKey: 'whyus.quality',
    descKey: 'whyus.quality.desc',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Users,
    titleKey: 'whyus.team',
    descKey: 'whyus.team.desc',
    color: 'from-purple-500 to-pink-500',
  },
]

export function WhyUsSection() {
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
    hidden: { opacity: 0, x: dir === 'rtl' ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="whyus" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className={dir === 'rtl' ? 'lg:order-2' : ''}
          >
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Team working"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={dir === 'rtl' ? 'lg:order-1' : ''}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-primary mb-6"
            >
              {t('whyus.title')}
            </motion.h2>

            <div className="space-y-6">
              {reasons.map((reason, idx) => {
                const Icon = reason.icon
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex gap-4"
                  >
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className={`flex-shrink-0 w-16 h-16 bg-gradient-to-br ${reason.color} rounded-lg flex items-center justify-center`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <div>
                      <h3 className="text-xl font-bold text-primary mb-2">
                        {t(reason.titleKey)}
                      </h3>
                      <p className="text-muted-foreground">
                        {t(reason.descKey)}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <motion.div
              variants={itemVariants}
              className="mt-8 p-6 bg-accent/10 rounded-xl border-l-4 border-accent"
            >
              <p className="text-primary font-semibold">
                ✓ Certified and insured for all project types
              </p>
              <p className="text-muted-foreground mt-2">
                Your peace of mind is our priority
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
