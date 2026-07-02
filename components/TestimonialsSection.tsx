'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useState, useEffect } from 'react'

const testimonials = [
  {
    name: 'John Smith',
    role: 'Homeowner',
    content: 'BuildCraft transformed our home. The team was professional, punctual, and delivered exceptional results. Highly recommended!',
    rating: 5,
    image: '👨‍💼',
  },
  {
    name: 'Sarah Johnson',
    role: 'Business Owner',
    content: 'We hired them for our office renovation. Their attention to detail and commitment to quality is unmatched. Best investment ever!',
    rating: 5,
    image: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    role: 'Property Manager',
    content: 'Professional, reliable, and incredibly responsive. They handle maintenance requests quickly and efficiently. Top-notch service!',
    rating: 5,
    image: '👨‍💻',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Project Coordinator',
    content: 'Working with BuildCraft on our commercial project was seamless. Their expertise and communication made everything smooth.',
    rating: 5,
    image: '👩‍🔧',
  },
]

export function TestimonialsSection() {
  const { t } = useLanguage()
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
    }),
  }

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-secondary relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            {t('reviews.title')}
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative h-96 flex items-center justify-center">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate={index === current ? 'center' : 'exit'}
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute w-full"
            >
              <div className="bg-white rounded-2xl p-8 md:p-12 shadow-xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h3 className="text-xl font-bold text-primary">
                      {testimonial.name}
                    </h3>
                    <p className="text-accent font-semibold">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-accent text-accent" />
                    </motion.div>
                  ))}
                </div>

                <p className="text-lg text-muted-foreground italic">
                  "{testimonial.content}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel Controls */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center gap-3 mt-12"
        >
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                setCurrent(index)
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current ? 'bg-accent w-8' : 'bg-border'
              }`}
            />
          ))}
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
