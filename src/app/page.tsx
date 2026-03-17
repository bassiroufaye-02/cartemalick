'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import ProfileImage from '@/components/ProfileImage';
import { SaveContactButton, WhatsAppButton, LinkedInButton } from '@/components/ContactButton';

export default function VCard() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-orange/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="glass-morphism rounded-2xl p-8 max-w-md w-full relative z-10"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="w-20 h-20 relative">
            <Image
              src="/logo.png"
              alt="Dekkal Yaakaar Logo"
              width={80}
              height={80}
              className="object-contain"
              priority
            />
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <ProfileImage
            src="/profil.jpg"
            alt="Malick SARR"
          />
        </motion.div>

        {/* Name and Title */}
        <motion.div variants={itemVariants} className="text-center mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">Malick SARR</h1>
          <p className="text-amber-orange font-semibold text-lg mb-1">Directeur de l'incubateur</p>
          <p className="text-white/90 font-medium">Dekkal Yaakaar</p>
        </motion.div>

        {/* Organization */}
        <motion.div variants={itemVariants} className="text-center mb-6">
          <p className="text-white/80 text-sm leading-relaxed">
            Université du Sine Saloum El Hadj Ibrahima NIASS (USSEIN)
          </p>
          <p className="text-white/70 text-sm mt-1">
            Sing Sing, Kaolack • Sénégal
          </p>
        </motion.div>

        {/* Contact Information */}
        <motion.div variants={itemVariants} className="space-y-3 mb-8">
          <div className="flex items-center text-white/90 text-sm">
            <svg className="w-4 h-4 mr-3 text-amber-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+221 77 572 98 11</span>
          </div>
          <div className="flex items-center text-white/90 text-sm">
            <svg className="w-4 h-4 mr-3 text-amber-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>+221 76 555 66 88</span>
          </div>
          <div className="flex items-center text-white/90 text-sm">
            <svg className="w-4 h-4 mr-3 text-amber-orange flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>sasarr.malick@gmail.com</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div variants={itemVariants} className="space-y-3">
          <SaveContactButton />
          <div className="grid grid-cols-2 gap-3">
            <WhatsAppButton />
            <LinkedInButton />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
