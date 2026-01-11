import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { caseStudies } from '../../data/caseStudies';
import { fadeInUp, slideInLeft, slideInRight } from '../../utils/animationVariants';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState(null);

  const formatNumber = (num, unit) => {
    if (unit === '₦') {
      return `₦${(num / 1000000).toFixed(1)}M`;
    }
    if (unit === '%') {
      return `${num}%`;
    }
    return num.toLocaleString();
  };

  return (
    <section id="case-studies" className="py-20 bg-light relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Title */}
        <SectionTitle
          subtitle="Proven Transformations"
          title="Deep-Dive Case Studies"
        />

        <motion.p
          className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          See exactly how we helped coaches and consultants transform their LinkedIn presence into a client-generating machine
        </motion.p>

        {/* Case Studies */}
        <div className="space-y-16">
          {caseStudies
            .filter(cs => cs.featured)
            .map((caseStudy, index) => (
              <motion.div
                key={caseStudy.id}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true, margin: "-100px" }}
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
              >
                <Card hoverable={false} className="overflow-hidden relative z-10">
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left Column - Image & Industry */}
                    <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                      {/* Image */}
                      <div className="w-full aspect-video bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg overflow-hidden">
                        <img 
                          src={`${caseStudy.image}`}
                          alt={caseStudy.clientName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Industry Badge */}
                      <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full font-semibold">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        {caseStudy.industry}
                      </div>

                      {/* Client Info */}
                      <div>
                        <h3 className="text-2xl font-bold text-dark mb-2">
                          {caseStudy.clientName}
                        </h3>
                        <p className="text-gray-600">
                          {caseStudy.results.timeframe} transformation
                        </p>
                      </div>

                      {/* Testimonial Quote */}
                      <div className="bg-light p-6 rounded-xl border-l-4 border-accent">
                        <p className="text-gray-700 italic mb-2">
                          "{caseStudy.results.testimonialQuote}"
                        </p>
                      </div>
                    </div>

                    {/* Right Column - Challenge, Solution, Results */}
                    <div className={`space-y-8 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                      {/* Challenge */}
                      <div>
                        <h4 className="text-xl font-bold text-dark mb-3 flex items-center gap-2">
                          <span className="w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            1
                          </span>
                          {caseStudy.challenge.title}
                        </h4>
                        <p className="text-gray-700 mb-4">
                          {caseStudy.challenge.description}
                        </p>
                        <ul className="space-y-2">
                          {caseStudy.challenge.painPoints.slice(0, 3).map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-600">
                              <span className="text-red-500 mt-1 flex-shrink-0">✗</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Solution */}
                      <div>
                        <h4 className="text-xl font-bold text-dark mb-3 flex items-center gap-2">
                          <span className="w-8 h-8 bg-blue-100 text-primary rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            2
                          </span>
                          {caseStudy.solution.title}
                        </h4>
                        <p className="text-gray-700 mb-4">
                          {caseStudy.solution.description}
                        </p>
                        <ul className="space-y-2">
                          {caseStudy.solution.tactics.slice(0, 3).map((tactic, i) => (
                            <li key={i} className="flex items-start gap-2 text-gray-600">
                              <CheckCircleIcon className="text-primary w-5 h-5 mt-0.5 flex-shrink-0" />
                              <span>{tactic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Results */}
                      <div>
                        <h4 className="text-xl font-bold text-dark mb-4 flex items-center gap-2">
                          <span className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                            3
                          </span>
                          The Results
                        </h4>
                        <div className="grid grid-cols-2 gap-4">
                          {caseStudy.results.metrics.map((metric, i) => (
                            <motion.div
                              key={i}
                              className="bg-gradient-to-br from-primary/5 to-accent/5 p-4 rounded-lg"
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                <TrendingUpIcon className="text-accent w-5 h-5 flex-shrink-0" />
                                <span className="text-xs text-gray-600 font-semibold uppercase">
                                  {metric.label}
                                </span>
                              </div>
                              <div className="flex items-baseline gap-2">
                                <span className="text-gray-400 line-through text-sm">
                                  {formatNumber(metric.before, metric.unit)}
                                </span>
                                <ArrowForwardIcon className="text-accent w-4 h-4" />
                                <span className="text-2xl font-bold text-dark">
                                  {formatNumber(metric.after, metric.unit)}
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-xl text-gray-700 mb-6">
            Ready to write your own success story?
          </p>
          <Button
            variant="primary"
            size="lg"
            icon={true}
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Our Services
          </Button>
        </motion.div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default CaseStudies;