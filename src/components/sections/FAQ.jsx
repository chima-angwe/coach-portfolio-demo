import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import { faqData } from "../../data/faqData";
import { staggerContainer, staggerItem } from "../../utils/animationVariants";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFaq = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-light relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <SectionTitle
          subtitle="Got Questions?"
          title="Frequently Asked Questions"
        />

        <motion.p
          className="text-center text-xl text-gray-600 max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Everything you need to know about working together. Can't find what
          you're looking for? Just reach out!
        </motion.p>

        <div className="max-w-4xl mx-auto">
          {/* FAQ Accordion */}
          <motion.div
            className="space-y-4"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
          >
            {faqData.map((faq) => (
              <motion.div
                key={faq.id}
                variants={staggerItem}
                className="bg-light rounded-xl overflow-hidden border border-gray-200 hover:border-primary/30 transition-colors"
              >
                {/* Question Button */}
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full px-6 py-5 flex items-start justify-between gap-4 text-left hover:bg-light transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        openId === faq.id
                          ? "bg-primary text-dark"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <HelpOutlineIcon className="w-5 h-5" />
                    </div>
                    <h3
                      className={`text-lg font-bold pt-1 transition-colors ${
                        openId === faq.id ? "text-primary" : "text-dark"
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  {/* Toggle Icon */}
                  <motion.div
                    className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary"
                    animate={{ rotate: openId === faq.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {openId === faq.id ? (
                      <RemoveIcon className="w-5 h-5" />
                    ) : (
                      <AddIcon className="w-5 h-5" />
                    )}
                  </motion.div>
                </button>

                {/* Answer Content */}
                <AnimatePresence>
                  {openId === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-20">
                        <p className="text-gray-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </motion.div>

          {/* Still Have Questions CTA */}
          <motion.div
            className="mt-12 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-10 text-center text-dark"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Still Have Questions?
              </h3>
              <p className="text-lg text-dark/90 mb-6">
                I'm happy to answer any questions you have about the coaching
                process, what to expect, or whether we'd be a good fit.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="mailto:hello@BekkyAdebayo.com"
                  className="inline-flex items-center justify-center gap-2 bg-light text-primary px-6 py-3 rounded-lg font-semibold hover:bg-light/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Email Me
                </motion.a>
                <motion.a
                  href="#lead-magnet"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .querySelector("#lead-magnet")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-dark px-6 py-3 rounded-lg font-semibold hover:bg-light/10 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Book a Call
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div
            className="mt-12 grid grid-cols-3 gap-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <div>
              <p className="text-3xl font-bold text-primary mb-1">24hrs</p>
              <p className="text-sm text-gray-600">Average Response Time</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-1">98%</p>
              <p className="text-sm text-gray-600">Client Satisfaction</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary mb-1">3,500+</p>
              <p className="text-sm text-gray-600">Clients Helped</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Background */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />
    </section>
  );
};

export default FAQ;
