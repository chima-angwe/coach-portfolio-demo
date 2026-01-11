import React from "react";
import { motion } from "framer-motion";
import AnimatedCounter from "../ui/AnimatedCounter";
import { STATS } from "../../utils/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
} from "../../utils/animationVariants";

const StatsCounter = () => {
  const stats = [
    {
      id: 1,
      value: STATS.clients,
      suffix: "+",
      label: "Clients Helped",
      description: "Coaches & consultants transformed",
    },
    {
      id: 2,
      value: STATS.followerGrowth,
      suffix: "+",
      label: "Avg. Follower Growth",
      description: "In 90 days with our system",
    },
    {
      id: 3,
      value: STATS.revenueGenerated / 1000000,
      prefix: "₦",
      suffix: "M+",
      label: "Revenue Generated",
      description: "For our clients collectively",
    },
    {
      id: 4,
      value: STATS.satisfaction,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Would recommend to others",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-dark">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Title */}
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <motion.p
            className="text-accent font-semibold text-sm uppercase tracking-wide mb-2"
            variants={fadeInUp}
          >
            Proven Track Record
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-dark mb-4"
            variants={fadeInUp}
          >
            Results That Speak for Themselves
          </motion.h2>
          <motion.p
            className="text-xl text-dark/80 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Real numbers from real clients building real businesses on LinkedIn
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="relative group"
              variants={staggerItem}
            >
              {/* Card */}
              <motion.div
                className="bg-light/10 backdrop-blur-lg rounded-2xl p-8 text-center border border-white/20 hover:bg-light/15 transition-all duration-300"
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
              >
                {/* Number */}
                <div className="mb-4">
                  <AnimatedCounter
                    end={stat.value}
                    duration={2500}
                    prefix={stat.prefix || ""}
                    suffix={stat.suffix || ""}
                    decimals={stat.value < 100 ? 0 : 0}
                  />
                </div>

                {/* Label */}
                <h3 className="text-xl font-bold text-dark mb-2">
                  {stat.label}
                </h3>

                {/* Description */}
                <p className="text-sm text-dark/70">{stat.description}</p>

                {/* Decorative Element */}
                <motion.div
                  className="absolute -top-2 -right-2 w-16 h-16 bg-accent/20 rounded-full blur-xl"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.5,
                  }}
                />
              </motion.div>

              {/* Bottom Accent Line */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-accent rounded-full group-hover:w-3/4 transition-all duration-500"
                initial={{ width: 0 }}
                whileInView={{ width: "75%" }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <p className="text-dark/60 text-sm">
            * Results based on client data from January 2023 - December 2024
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsCounter;
