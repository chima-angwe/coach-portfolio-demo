import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { featuredContent } from '../../data/featuredContent';
import { staggerContainer, staggerItem } from '../../utils/animationVariants';
import * as Icons from '@mui/icons-material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const FeaturedContent = () => {
  // Filter for featured items
  const featured = featuredContent.filter(item => item.featured);

  const typeColors = {
    speaking: 'from-purple-500 to-purple-600',
    podcast: 'from-blue-500 to-blue-600',
    article: 'from-green-500 to-green-600',
    post: 'from-orange-500 to-orange-600',
    media: 'from-red-500 to-red-600',
    workshop: 'from-indigo-500 to-indigo-600'
  };

  const typeBadges = {
    speaking: 'Speaking',
    podcast: 'Podcast',
    article: 'Featured',
    post: 'Viral Post',
    media: 'Media',
    workshop: 'Workshop'
  };

  return (
    <section id="featured-content" className="py-20 bg-gradient-to-br from-light via-white to-light relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Title */}
        <SectionTitle
          subtitle="Media & Recognition"
          title="Featured Content & Speaking"
        />

        <motion.p
          className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Sharing LinkedIn strategies across podcasts, conferences, and publications
        </motion.p>

        {/* Featured Content Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 relative z-10"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {featured.map((item) => {
            const IconComponent = Icons[item.icon];
            
            return (
              <motion.div
                key={item.id}
                variants={staggerItem}
              >
                <Card hoverable={true} className="h-full group relative">
                  <div className="space-y-4 relative z-10">
                    {/* Icon & Badge */}
                    <div className="flex items-start justify-between">
                      <div className={`w-14 h-14 bg-gradient-to-br ${typeColors[item.type]} rounded-xl flex items-center justify-center text-dark shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        {IconComponent && <IconComponent className="w-7 h-7" />}
                      </div>
                      <span className={`px-3 py-1 bg-gradient-to-r ${typeColors[item.type]} text-dark text-xs font-bold rounded-full`}>
                        {typeBadges[item.type]}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-dark leading-tight group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Date */}
                    <p className="text-sm text-gray-500">
                      {item.date}
                    </p>

                    {/* Link */}
                    <motion.a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                      whileHover={{ x: 5 }}
                    >
                      {item.linkText}
                      <ArrowForwardIcon className="w-4 h-4" />
                    </motion.a>
                  </div>

                  {/* Decorative Corner */}
                  <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${typeColors[item.type]} opacity-5 rounded-bl-full -z-5`} />
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-dark">
            <div>
              <motion.p 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring" }}
              >
                50+
              </motion.p>
              <p className="text-dark/80">Speaking Engagements</p>
            </div>
            <div>
              <motion.p 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, type: "spring" }}
              >
                25+
              </motion.p>
              <p className="text-dark/80">Podcast Features</p>
            </div>
            <div>
              <motion.p 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: "spring" }}
              >
                100K+
              </motion.p>
              <p className="text-dark/80">Content Views</p>
            </div>
            <div>
              <motion.p 
                className="text-4xl md:text-5xl font-bold mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, type: "spring" }}
              >
                15+
              </motion.p>
              <p className="text-dark/80">Media Features</p>
            </div>
          </div>
        </motion.div>

        {/* Logos Section */}
        <motion.div
          className="mt-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-center text-sm text-gray-500 uppercase tracking-wide mb-8">
            As Featured On
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
            <span className="text-2xl font-bold text-dark">TechCabal</span>
            <span className="text-2xl font-bold text-dark">The Guardian</span>
            <span className="text-2xl font-bold text-dark">LinkedIn Local</span>
            <span className="text-2xl font-bold text-dark">Nairametrics</span>
            <span className="text-2xl font-bold text-dark">Business Day</span>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-gray-600 mb-2">
            Want me to speak at your event or appear on your podcast?
          </p>
          <motion.a
            href="mailto:hello@BekkyAdebayo.com"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all text-lg"
            whileHover={{ x: 5 }}
          >
            Get in Touch
            <ArrowForwardIcon className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default FeaturedContent;