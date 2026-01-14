import React from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";
import { fadeInUp, fadeIn } from "../../utils/animationVariants";
import { SITE_INFO, CTA_LINKS } from "../../utils/constants";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

const Hero = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-20 bg-gradient-to-br from-light via-white to-secondary/10 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial="initial"
            animate="animate"
            className="space-y-6 relative z-20"
          >
            {/* Badge */}
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-semibold"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              Available for New Clients
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-dark leading-tight"
            >
              Turn Your LinkedIn Profile Into a{" "}
              <span className="text-primary">Client-Generating</span> Machine
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl text-gray-700 leading-relaxed"
            >
              I help coaches and consultants build authority, attract premium
              clients, and scale their income through strategic LinkedIn growth.
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap items-center gap-4 text-sm text-gray-600"
            >
              <span className="flex items-center gap-2">
                <span className="text-accent">✓</span> 3,500+ Clients Helped
              </span>
              <span className="flex items-center gap-2">
                <span className="text-accent">✓</span> ₦50M+ Revenue Generated
              </span>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Button
                variant="primary"
                size="lg"
                icon={true}
                href={CTA_LINKS.bookCall}
              >
                Book Your Free Strategy Call
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={(e) => scrollToSection(e, "#case-studies")}
              >
                See Client Results
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 1.0 }}
              className="flex items-center gap-4 pt-4"
            >
              <span className="text-sm text-gray-600">Follow me:</span>
              <div className="flex gap-3">
                <motion.a
                  href={SITE_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-primary text-dark rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LinkedInIcon className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href={SITE_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-dark text-dark rounded-full hover:bg-dark/90 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <TwitterIcon className="w-5 h-5" />
                </motion.a>
                <motion.a
                  href={SITE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-dark rounded-full hover:opacity-90 transition-opacity"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <InstagramIcon className="w-5 h-5" />
                </motion.a>
              </div>
            </motion.div>

            {/* As Featured On */}
            <motion.div
              variants={fadeInUp}
              transition={{ delay: 1.1 }}
              className="pt-8 border-t border-gray-200"
            >
              <p className="text-sm text-gray-600 mb-3 font-semibold">
                AS FEATURED ON
              </p>
              <div className="flex flex-wrap items-center gap-6 opacity-70">
                <span className="text-lg font-semibold text-dark">
                  TechCabal
                </span>
                <span className="text-lg font-semibold text-dark">
                  The Guardian
                </span>
                <span className="text-lg font-semibold text-dark">
                  LinkedIn Local
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative h-full min-h-[500px]"
          >
            <div className="relative w-full h-full max-w-lg mx-auto">
              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-6 -right-6 w-72 h-72 bg-accent/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />

              {/* Photo */}
              <div className="relative z-10 w-full aspect-square max-w-lg rounded-2xl shadow-2xl overflow-hidden bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1573496358961-3c82861ab8f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmxhY2slMjB3b21hbiUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D"
                  alt="Bekky Adebayo - LinkedIn Coach"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-4 -left-4 bg-light rounded-xl shadow-xl p-4 z-20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-dark font-bold text-lg">
                    15K
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-dark">
                      LinkedIn Followers
                    </p>
                    <p className="text-xs text-gray-500">& Growing Daily</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-dark/30 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-dark/50 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default Hero;
