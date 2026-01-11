import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import TestimonialCard from '../ui/TestimonialCard';
import { testimonials } from '../../data/testimonials';
import { staggerContainer, staggerItem } from '../../utils/animationVariants';
import StarIcon from '@mui/icons-material/Star';

const Testimonials = () => {
  // Filter for featured testimonials
  const featuredTestimonials = testimonials.filter(t => t.featured);

  return (
    <section id="testimonials" className="py-20 bg-light">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <SectionTitle
          subtitle="Client Success Stories"
          title="Real People, Real Results"
        />

        {/* Subtitle with Stars */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + (i * 0.1) }}
              >
                <StarIcon className="text-accent w-6 h-6" />
              </motion.div>
            ))}
          </div>
          <p className="text-gray-600 text-lg">
            Join hundreds of coaches who've transformed their LinkedIn presence
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featuredTestimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              variants={staggerItem}
            >
              <TestimonialCard testimonial={testimonial} />
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {/* Badge 1 */}
          <motion.div
            className="flex items-center gap-3 p-4 bg-light rounded-xl shadow-md"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">✓</span>
            </div>
            <div>
              <p className="font-bold text-dark">98% Success Rate</p>
              <p className="text-sm text-gray-600">Clients achieve goals</p>
            </div>
          </motion.div>

          {/* Badge 2 */}
          <motion.div
            className="flex items-center gap-3 p-4 bg-light rounded-xl shadow-md"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🎯</span>
            </div>
            <div>
              <p className="font-bold text-dark">90-Day Guarantee</p>
              <p className="text-sm text-gray-600">See results or refund</p>
            </div>
          </motion.div>

          {/* Badge 3 */}
          <motion.div
            className="flex items-center gap-3 p-4 bg-light rounded-xl shadow-md"
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">💼</span>
            </div>
            <div>
              <p className="font-bold text-dark">3,500+ Clients</p>
              <p className="text-sm text-gray-600">Across 50+ industries</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom CTA Text */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-gray-600 text-lg mb-2">
            Want results like these?
          </p>
          <motion.a
            href="#services"
            className="text-primary font-bold text-lg hover:text-primary/80 transition-colors inline-flex items-center gap-2 group"
            whileHover={{ x: 5 }}
          >
            See How We Can Help You
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;