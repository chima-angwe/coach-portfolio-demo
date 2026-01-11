import React from "react";
import { motion } from "framer-motion";
import { SITE_INFO, CTA_LINKS } from "../../utils/constants";
import { fadeInUp } from "../../utils/animationVariants";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import FavoriteIcon from "@mui/icons-material/Favorite";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#hero" },
    { name: "Services", href: "#services" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  const resources = [
    { name: "Free LinkedIn Guide", href: "#lead-magnet" },
    { name: "Client Testimonials", href: "#testimonials" },
    { name: "Featured Content", href: "#featured-content" },
    { name: "Book a Call", href: CTA_LINKS.bookCall },
  ];

  const scrollToSection = (e, href) => {
    e.preventDefault();
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.open(href, "_blank");
    }
  };

  return (
    <footer className="bg-black text-white relative z-10">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1 - Brand & Description */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">
              {SITE_INFO.name}
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {SITE_INFO.title}
            </p>
            <p className="text-gray-400 text-sm">
              Helping coaches and consultants build authority and attract
              premium clients through strategic LinkedIn growth.
            </p>
          </motion.div>

          {/* Column 2 - Quick Links */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-300 hover:text-accent transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-accent group-hover:w-4 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Resources */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-4 text-white">Resources</h4>
            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="text-gray-300 hover:text-accent transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-accent group-hover:w-4 transition-all duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Contact & Social */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-4 text-white">Get in Touch</h4>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3 text-gray-300">
                <EmailIcon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {SITE_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <PhoneIcon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>{SITE_INFO.phone}</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <LocationOnIcon className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span>{SITE_INFO.location}</span>
              </li>
            </ul>

            {/* Social Links */}
            <div>
              <p className="text-sm text-gray-400 mb-3">Follow me on social:</p>
              <div className="flex gap-3">
                <motion.a
                  href={SITE_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-primary rounded-lg transition-colors"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <LinkedInIcon className="w-5 h-5 text-white" />
                </motion.a>
                <motion.a
                  href={SITE_INFO.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-[#1DA1F2] rounded-lg transition-colors"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <TwitterIcon className="w-5 h-5 text-white" />
                </motion.a>
                <motion.a
                  href={SITE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 rounded-lg transition-colors"
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <InstagramIcon className="w-5 h-5 text-white" />
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 bg-dark">
        <div className="container mx-auto px-4 md:px-6 py-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <motion.p
              className="text-gray-300 text-sm text-center md:text-left"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              © {currentYear} {SITE_INFO.name}. All rights reserved.
            </motion.p>

            {/* Made with Love */}
            <motion.p
              className="text-gray-300 text-sm flex items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Built with{" "}
              <FavoriteIcon className="w-4 h-4 text-red-500 animate-pulse" />{" "}
              for coaches who want to grow
            </motion.p>

            {/* Legal Links */}
            <motion.div
              className="flex gap-6 text-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a
                href="#"
                className="text-gray-300 hover:text-accent transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-accent transition-colors"
              >
                Terms of Service
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-accent hover:bg-accent/90 text-white rounded-full shadow-lg flex items-center justify-center z-40"
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, margin: "-200px" }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </footer>
  );
};

export default Footer;
