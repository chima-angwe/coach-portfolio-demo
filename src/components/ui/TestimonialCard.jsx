import React from "react";
import { motion } from "framer-motion";
import Card from "./Card";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const TestimonialCard = ({ testimonial }) => {
  const { name, role, company, quote, results, image } = testimonial;

  const formatResults = () => {
    if (results.followers) {
      return `${results.followers.before.toLocaleString()} → ${results.followers.after.toLocaleString()} followers | ₦${(
        results.revenue / 1_000_000
      ).toFixed(1)}M revenue`;
    }
    if (results.impressions) {
      return `${results.impressions.before.toLocaleString()} → ${results.impressions.after.toLocaleString()} impressions | ${
        results.clients
      } ${results.clientType} clients`;
    }
    if (results.waitlist) {
      return `${results.waitlist}-person waitlist in ${results.timeframe}`;
    }
    return "";
  };

  // Fallback avatar (initials) if image is missing
  const getFallbackAvatar = (name) => {
    const initials = name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();

    return `https://via.placeholder.com/64?text=${initials}`;
  };

  return (
    <Card hoverable className="relative h-full">
      {/* Quote Icon */}
      <div className="absolute -top-4 -left-4 bg-accent text-dark p-3 rounded-full shadow-lg z-20">
        <FormatQuoteIcon className="w-6 h-6" />
      </div>

      {/* Profile */}
      <div className="flex items-center gap-4 mb-4 mt-2 relative z-10">
        <img
          src={image || getFallbackAvatar(name)}
          alt={name}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0 bg-gray-200"
        />
        <div>
          <h4 className="font-bold text-lg text-dark">{name}</h4>
          <p className="text-sm text-gray-600">{role}</p>
          {company && <p className="text-xs text-gray-500">{company}</p>}
        </div>
      </div>

      {/* Quote */}
      <p className="text-gray-700 mb-4 leading-relaxed italic relative z-10">
        “{quote}”
      </p>

      {/* Results */}
      <div className="flex items-center gap-2 p-3 bg-accent/10 rounded-lg relative z-10">
        <TrendingUpIcon className="text-accent w-5 h-5 flex-shrink-0" />
        <p className="text-sm font-semibold text-dark">{formatResults()}</p>
      </div>
    </Card>
  );
};

export default TestimonialCard;
