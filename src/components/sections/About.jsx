import React from "react";
import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import Button from "../ui/Button";
import { SITE_INFO, CTA_LINKS } from "../../utils/constants";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
} from "../../utils/animationVariants";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const About = () => {
  const credentials = [
    {
      icon: SchoolIcon,
      title: "Certified LinkedIn Marketing Expert",
      description: "Official LinkedIn certification holder",
    },
    {
      icon: WorkIcon,
      title: "5+ Years Experience",
      description: "Full-time LinkedIn strategist since 2019",
    },
    {
      icon: EmojiEventsIcon,
      title: "Featured Speaker",
      description: "LinkedIn Local Lagos & multiple conferences",
    },
  ];

  const expertise = [
    "Content Strategy & Copywriting",
    "Profile Optimization & SEO",
    "Engagement & Community Building",
    "Lead Generation Systems",
    "Personal Branding",
    "LinkedIn Algorithm Mastery",
  ];

  return (
    <section id="about" className="py-20 bg-light relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Title */}
        <SectionTitle subtitle="About Me" title="Hi, I'm Bekky Adebayo" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Left Column - Image */}
          <motion.div
            variants={slideInLeft}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="relative z-20"
          >
            <div className="relative w-full max-w-md mx-auto">
              {/* Main Photo */}
              <div className="relative z-10 w-full aspect-[4/5] bg-gradient-to-br from-primary via-secondary to-accent rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1573496358961-3c82861ab8f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmxhY2slMjB3b21hbiUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D" 
                  alt="Bekky Adebayo - LinkedIn Growth Strategist"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-6 -right-6 w-40 h-40 bg-accent/20 rounded-full blur-2xl -z-20"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary/20 rounded-full blur-2xl -z-20"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />

              {/* Stats Badge */}
              <motion.div
                className="absolute -bottom-6 -right-6 bg-light rounded-xl shadow-xl p-4 z-30"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <LinkedInIcon className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-2xl font-bold text-dark">15K+</p>
                    <p className="text-xs text-gray-500">Followers</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column - Story */}
          <motion.div
            variants={slideInRight}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6 relative z-20"
          >
            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              variants={fadeInUp}
            >
              I wasn't always a LinkedIn expert. Five years ago, I was a
              struggling business coach posting content that no one saw, getting
              zero leads, and wondering if social media actually worked for
              professional services.
            </motion.p>

            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              variants={fadeInUp}
            >
              Everything changed when I cracked the LinkedIn algorithm and built
              a system that turned my profile into a client magnet. Within 90
              days, I went from 200 followers to 5,000+, and started booking 3-5
              discovery calls per week—without spending a naira on ads.
            </motion.p>

            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              variants={fadeInUp}
            >
              Since then, I've helped over 3,500 coaches, consultants, and
              service providers do the same. My clients have collectively
              generated over ₦50M in revenue from LinkedIn alone, and many have
              become recognized thought leaders in their industries.
            </motion.p>

            <motion.p
              className="text-lg text-gray-700 leading-relaxed"
              variants={fadeInUp}
            >
              <strong className="text-dark">My mission is simple:</strong> Help
              purpose-driven professionals build authority, attract premium
              clients, and scale their income through strategic LinkedIn
              growth—without burnout, without ads, and without wasting time on
              vanity metrics.
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={fadeInUp} className="pt-4">
              <Button
                variant="primary"
                size="lg"
                icon={true}
                href={SITE_INFO.social.linkedin}
              >
                Connect on LinkedIn
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Credentials */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            animate: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
              },
            },
          }}
        >
          {credentials.map((cred, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-light rounded-xl p-6 text-center hover:shadow-lg transition-shadow relative z-10"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <cred.icon className="w-8 h-8 text-dark" />
              </div>
              <h4 className="font-bold text-dark mb-2">{cred.title}</h4>
              <p className="text-sm text-gray-600">{cred.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Expertise Grid */}
        <motion.div
          className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl md:text-3xl font-bold text-dark text-center mb-8">
            Core Areas of Expertise
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {expertise.map((skill, index) => (
              <motion.div
                key={index}
                className="bg-light rounded-lg px-6 py-4 text-center font-semibold text-dark shadow-sm hover:shadow-md transition-shadow"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Quote */}
        <motion.div
          className="text-center mt-16 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="max-w-3xl mx-auto">
            <p className="text-2xl md:text-3xl font-bold text-dark mb-4 italic">
              "Your expertise deserves to be seen. Let me help you get there."
            </p>
            <p className="text-gray-600">— Bekky Adebayo</p>
          </div>
        </motion.div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default About;