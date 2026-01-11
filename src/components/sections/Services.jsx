import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { services } from '../../data/services';
import { staggerContainer, staggerItem } from '../../utils/animationVariants';
import CheckIcon from '@mui/icons-material/Check';
import StarIcon from '@mui/icons-material/Star';
import * as Icons from '@mui/icons-material';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-to-br from-light via-white to-light">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <SectionTitle
          subtitle="How I Can Help You"
          title="Services & Programs"
        />

        <motion.p
          className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Choose the right solution for your LinkedIn growth journey - from done-with-you coaching to DIY resources
        </motion.p>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => {
            const IconComponent = Icons[service.icon];
            
            return (
              <motion.div
                key={service.id}
                variants={staggerItem}
                className="relative"
              >
                {/* Popular Badge */}
                {service.popular && (
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                  >
                    <div className="bg-accent text-dark px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                      <StarIcon className="w-4 h-4" />
                      MOST POPULAR
                    </div>
                  </motion.div>
                )}

                <Card 
                  hoverable={true}
                  className={`h-full ${service.popular ? 'border-2 border-accent shadow-xl' : ''}`}
                >
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center text-dark shadow-lg">
                      {IconComponent && <IconComponent className="w-8 h-8" />}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-dark mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <div className="mb-6 space-y-3">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <CheckIcon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 my-6"></div>

                  {/* Pricing & CTA */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-4xl font-bold text-dark">
                          {service.price}
                        </span>
                        <span className="text-gray-500">
                          {service.priceInterval}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {service.duration}
                      </p>
                    </div>

                    <Button
                      variant={service.popular ? "primary" : "secondary"}
                      size="md"
                      icon={true}
                      href={service.ctaLink}
                      className="w-full"
                    >
                      {service.cta}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Info Section */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckIcon className="w-6 h-6 text-accent" />
            </div>
            <h4 className="font-bold text-dark mb-2">100% Satisfaction Guarantee</h4>
            <p className="text-gray-600 text-sm">
              Not happy after the first session? Get a full refund, no questions asked.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icons.SupportAgent className="w-6 h-6 text-primary" />
            </div>
            <h4 className="font-bold text-dark mb-2">Ongoing Support</h4>
            <p className="text-gray-600 text-sm">
              Email support between sessions to keep you on track and answer questions.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icons.Groups className="w-6 h-6 text-secondary" />
            </div>
            <h4 className="font-bold text-dark mb-2">Private Community</h4>
            <p className="text-gray-600 text-sm">
              Join our exclusive community of coaches building their LinkedIn presence.
            </p>
          </div>
        </motion.div>

        {/* Custom Package CTA */}
        <motion.div
          className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-center text-dark"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-3xl font-bold mb-4">
            Need a Custom Package?
          </h3>
          <p className="text-xl text-dark/90 mb-6 max-w-2xl mx-auto">
            Looking for something different? Let's chat about creating a custom coaching package tailored to your specific needs and goals.
          </p>
          <Button
            variant="ghost"
            size="lg"
            icon={true}
            href="#lead-magnet"
            className="bg-light text-primary hover:bg-light/90"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#lead-magnet')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get in Touch
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;