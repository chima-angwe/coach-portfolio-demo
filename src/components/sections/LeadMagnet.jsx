import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/animationVariants';
import DownloadIcon from '@mui/icons-material/Download';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';

const LeadMagnet = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '' });
      }, 5000);
    }, 1500);
  };

  const benefits = [
    "The 5-step LinkedIn profile optimization checklist",
    "10 proven content templates that drive engagement",
    "My secret engagement strategy (30 mins/day)",
    "How to find and connect with ideal clients",
    "The LinkedIn algorithm decoded (what really works)"
  ];

  return (
    <section id="lead-magnet" className="py-20 bg-gradient-to-br from-primary via-primary/95 to-dark relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Copy */}
            <motion.div
              variants={slideInLeft}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              className="text-dark space-y-6"
            >
              {/* Badge */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full text-sm font-bold"
              >
                <DownloadIcon className="w-4 h-4" />
                FREE GUIDE
              </motion.div>

              {/* Headline */}
              <motion.h2
                variants={fadeInUp}
                className="text-4xl md:text-5xl font-bold leading-tight"
              >
                Get My Free LinkedIn Growth Blueprint
              </motion.h2>

              {/* Subheadline */}
              <motion.p
                variants={fadeInUp}
                className="text-xl text-dark/90 leading-relaxed"
              >
                The exact system I used to go from 200 to 15,000+ followers and generate consistent high-quality leads.
              </motion.p>

              {/* Benefits List */}
              <motion.div
                variants={fadeInUp}
                className="space-y-3 pt-4"
              >
                <p className="font-semibold text-dark/90 mb-4">
                  Inside this FREE guide, you'll discover:
                </p>
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <CheckCircleIcon className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-dark/90">{benefit}</span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Social Proof */}
              <motion.div
                variants={fadeInUp}
                className="pt-6 flex flex-wrap items-center gap-4"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-light/20 border-2 border-white flex items-center justify-center font-bold text-sm"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div className="text-dark/90">
                  <p className="font-semibold">5,000+ Downloads</p>
                  <p className="text-sm text-dark/70">Join successful coaches already using this system</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              variants={slideInRight}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="bg-light rounded-2xl shadow-2xl p-8 md:p-10">
                {!isSubmitted ? (
                  <>
                    <h3 className="text-2xl font-bold text-dark mb-2">
                      Download Your Free Guide
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Enter your details below and get instant access
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Name Input */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-dark mb-2">
                          Full Name
                        </label>
                        <div className="relative">
                          <PersonIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            placeholder="Enter your name"
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Email Input */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-dark mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <EmailIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="your@email.com"
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Submit Button */}
                      <Button
                        variant="primary"
                        size="lg"
                        icon={true}
                        type="submit"
                        className="w-full"
                        disabled={isLoading}
                      >
                        {isLoading ? 'Sending...' : 'Get Free Access Now'}
                      </Button>

                      {/* Privacy Note */}
                      <p className="text-xs text-gray-500 text-center">
                        🔒 Your information is 100% secure. No spam, ever.
                      </p>
                    </form>
                  </>
                ) : (
                  <motion.div
                    className="text-center py-8"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <motion.div
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: "spring" }}
                    >
                      <CheckCircleIcon className="w-12 h-12 text-green-600" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-dark mb-3">
                      Check Your Email!
                    </h3>
                    <p className="text-gray-600 mb-2">
                      Your free LinkedIn Growth Blueprint is on its way to:
                    </p>
                    <p className="font-semibold text-primary mb-6">
                      {formData.email}
                    </p>
                    <p className="text-sm text-gray-500">
                      Don't forget to check your spam folder if you don't see it in a few minutes.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        className="absolute -top-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
    </section>
  );
};

export default LeadMagnet;