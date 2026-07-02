'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const projects = [
  {
    id: 1,
    title: 'Modern Office Complex',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/3531446/pexels-photo-3531446.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 2,
    title: 'Residential Development',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 3,
    title: 'Home Renovation Project',
    category: 'Renovation',
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 4,
    title: 'Commercial Retail Space',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/1576941/pexels-photo-1576941.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 5,
    title: 'Luxury Home Build',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/1978119/pexels-photo-1978119.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
  {
    id: 6,
    title: 'Industrial Facility',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/3587478/pexels-photo-3587478.jpeg?auto=compress&cs=tinysrgb&w=600',
    year: '2023',
  },
]

export function ProjectsSection() {
  const { t, dir } = useLanguage()
  const [hoveredId, setHoveredId] = useState<number | null>(null)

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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20 md:py-28 bg-secondary relative overflow-hidden">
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
            {t('projects.title')}
          </h2>
          <div className="w-16 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ y: -8 }}
              className="group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden bg-primary">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-300" />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={hoveredId === project.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white pointer-events-none"
              >
                <h3 className="text-2xl font-bold mb-2 text-center px-4">{project.title}</h3>
                <p className="text-white/80 mb-4">{project.category}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-2 bg-accent rounded-lg font-semibold hover:bg-white hover:text-accent transition-all pointer-events-auto"
                >
                  {t('projects.view')}
                </motion.button>
              </motion.div>

              <div className="bg-white p-4 md:p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-primary">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {project.year}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
