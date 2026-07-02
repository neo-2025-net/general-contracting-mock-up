'use client'

import { useLanguage } from '@/app/context/LanguageContext'
import { motion } from 'framer-motion'
import { useState } from 'react'
import Link from 'next/link'

export function Navigation() {
  const { language, setLanguage, t, dir } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'nav.home', href: '#home' },
    { label: 'nav.services', href: '#services' },
    { label: 'nav.projects', href: '#projects' },
    { label: 'nav.about', href: '#whyus' },
    { label: 'nav.testimonials', href: '#testimonials' },
    { label: 'nav.contact', href: '#contact' },
  ]

  const handleScroll = (href: string) => {
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed w-full top-0 z-40 bg-white/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">BC</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <h1 className="font-bold text-primary text-lg">BuildCraft</h1>
            <p className="text-xs text-accent">Contracting</p>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => handleScroll(item.href)}
              className="text-primary hover:text-accent transition-colors duration-300 font-medium"
            >
              {t(item.label)}
            </motion.button>
          ))}
        </div>

        {/* Language Toggle - Fixed Position */}
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-secondary rounded-lg p-1">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded transition-all duration-300 ${
                language === 'en'
                  ? 'bg-accent text-white'
                  : 'text-primary hover:text-accent'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-3 py-1 rounded transition-all duration-300 ${
                language === 'ar'
                  ? 'bg-accent text-white'
                  : 'text-primary hover:text-accent'
              }`}
            >
              AR
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col gap-1.5 items-center justify-center"
          >
            <motion.span
              animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-primary rounded"
            />
            <motion.span
              animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-0.5 bg-primary rounded"
            />
            <motion.span
              animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-6 h-0.5 bg-primary rounded"
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{
          opacity: mobileMenuOpen ? 1 : 0,
          height: mobileMenuOpen ? 'auto' : 0,
        }}
        className="lg:hidden border-t border-border bg-white overflow-hidden"
      >
        <div className="px-4 py-4 space-y-3">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScroll(item.href)}
              className="block w-full text-left px-4 py-2 text-primary hover:text-accent hover:bg-secondary rounded transition-colors"
            >
              {t(item.label)}
            </button>
          ))}
        </div>
      </motion.div>
    </header>
  )
}
