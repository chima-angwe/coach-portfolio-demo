import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { CTA_LINKS, SITE_INFO } from '../../utils/constants';
import { fadeInUp, scaleIn } from '../../utils/animationVariants';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const FinalCTA = () => {
  const urgencyPoints = [
    {
      icon: TrendingUpIcon,
      text: "Only 5 coaching spots available this month"
    },
    {
      icon: AccessTimeIcon,
      text: "Next cohort starts in 2 weeks"
    },
    {
      icon: EmojiEventsIcon,
      text: "Limited-time bonus: Free profile audit ($50k value)"
    }
  ];

  return (
    <section className="py-20 bg-light relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Main CTA Card */}
          <motion.div
            className="relative bg-gradient-to-br from-primary via-secondary to-dark rounded-3xl overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid)" />
                </svg>
              </div>
            </div>

            {/* Content */}
            <div className="relative z-10 p-8 md:p-12 lg:p-16 text-center text-dark">
              {/* Badge */}
              <motion.div
                variants={scaleIn}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full text-sm font-bold mb-6"
              >
                <span className="w-2 h-2 bg-light rounded-full animate-pulse text-black"></span>
                LIMITED AVAILABILITY
              </motion.div>

              {/* Headline */}
              <motion.h2
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-black"
              >
                Ready to Transform Your LinkedIn Presence?
              </motion.h2>

              {/* Subheadline */}
              <motion.p
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-dark/90 mb-8 max-w-3xl mx-auto leading-relaxed"
              >
                Stop posting into the void. Start attracting premium clients who are excited to work with you.
              </motion.p>

              {/* Urgency Points */}
              <motion.div
                className="grid md:grid-cols-3 gap-4 mb-10 max-w-4xl mx-auto"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {urgencyPoints.map((point, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 bg-light/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (index * 0.1) }}
                    whileHover={{ 
                      y: -4,
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      transition: { duration: 0.2 }
                    }}
                  >
                    <point.icon className="w-6 h-6 text-accent flex-shrink-0" />
                    <p className="text-sm text-left font-medium">{point.text}</p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  variant="ghost"
                  size="lg"
                  icon={true}
                  href={CTA_LINKS.bookCall}
                  className="bg-accent hover:bg-accent/90 text-dark border-0 shadow-xl hover:shadow-2xl min-w-[250px]"
                >
                  Book Your Strategy Call
                </Button>
                <Button
                  variant="ghost"
                  size="lg"
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-light/10 backdrop-blur-sm hover:bg-light/20 text-dark border-2 border-white/30 min-w-[250px]"
                >
                  View All Services
                </Button>
              </motion.div>

              {/* Trust Line */}
              <motion.p
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="text-dark/70 text-sm"
              >
                ✓ No credit card required • ✓ Free 30-minute consultation • ✓ Money-back guarantee
              </motion.p>
            </div>

            {/* Decorative Animated Elements */}
            <motion.div
              className="absolute top-10 right-10 w-40 h-40 bg-accent/30 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute bottom-10 left-10 w-40 h-40 bg-light/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.2, 0.5, 0.2],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </motion.div>

          {/* Bottom Stats */}
          <motion.div
            className="grid grid-cols-3 gap-8 mt-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            <div>
              <p className="text-4xl font-bold text-primary mb-2">3,500+</p>
              <p className="text-gray-600">Success Stories</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">98%</p>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-primary mb-2">₦50M+</p>
              <p className="text-gray-600">Revenue Generated</p>
            </div>
          </motion.div>

          {/* Testimonial Quote */}
          <motion.div
            className="mt-12 bg-light rounded-2xl p-8 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <p className="text-xl text-gray-700 italic mb-4">
              "Working with Bekky was the best investment I made in my business this year. My LinkedIn went from crickets to 10+ quality leads per week."
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-dark font-bold">
                C
              </div>
              <div className="text-left">
                <p className="font-bold text-dark">Chidinma Adeyemi</p>
                <p className="text-sm text-gray-600">Business Coach</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;