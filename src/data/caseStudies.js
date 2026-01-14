export const caseStudies = [
  {
    id: 1,
    clientName: "Anonymous Wellness Coach",
    industry: "Health & Wellness",
    image:
      "https://plus.unsplash.com/premium_photo-1661589836910-b3b0bf644bd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhY2slMjB3b21hbiUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",

    challenge: {
      title: "The Problem",
      description:
        "Posting 5 times per week but getting less than 1,000 impressions per post. Zero client inquiries from LinkedIn despite having 450 followers.",
      painPoints: [
        "Content not resonating with target audience",
        "Profile not optimized for conversions",
        "No clear engagement strategy",
        "Inconsistent posting schedule",
      ],
    },

    solution: {
      title: "The Strategy",
      description:
        "Implemented a complete LinkedIn transformation including profile optimization, strategic content pillars, and systematic engagement approach.",
      tactics: [
        "Redesigned profile for wellness coach positioning",
        "Created 4 core content pillars aligned with ideal client problems",
        "Developed daily engagement routine (30 mins)",
        "Implemented strategic hashtag research",
        "Created compelling CTAs in every post",
      ],
    },

    results: {
      timeframe: "3 months",
      metrics: [
        { label: "Followers", before: 450, after: 8200, unit: "" },
        { label: "Avg Post Impressions", before: 800, after: 35000, unit: "" },
        { label: "Engagement Rate", before: 0.5, after: 8.2, unit: "%" },
        { label: "Clients Signed", before: 0, after: 11, unit: "" },
        { label: "Revenue Generated", before: 0, after: 4500000, unit: "₦" },
      ],
      testimonialQuote:
        "Bekky's strategy was the missing piece. My inbox is now full of qualified leads every single week.",
    },

    featured: true,
  },
  {
    id: 2,
    clientName: "B2B SaaS Founder",
    industry: "Technology",
    image:
      "https://plus.unsplash.com/premium_photo-1661589836910-b3b0bf644bd5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxhY2slMjB3b21hbiUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D",

    challenge: {
      title: "The Problem",
      description:
        "Had 3,000 followers but minimal engagement. Posts were getting seen but not driving enterprise conversations or demos.",
      painPoints: [
        "Content too generic and promotional",
        "Not positioning as thought leader",
        "Missing enterprise buyer language",
        "No systematic lead nurture process",
      ],
    },

    solution: {
      title: "The Strategy",
      description:
        "Repositioned messaging for enterprise buyers, created thought leadership content series, and optimized for LinkedIn algorithm.",
      tactics: [
        "Shifted from product-focused to problem-focused content",
        "Created weekly thought leadership series",
        "Implemented strategic commenting on key industry posts",
        "Developed enterprise buyer persona targeting",
        "Created lead magnet and nurture sequence",
      ],
    },

    results: {
      timeframe: "4 months",
      metrics: [
        { label: "Engagement Rate", before: 0.5, after: 8.2, unit: "%" },
        { label: "Enterprise Leads/Month", before: 0, after: 7, unit: "" },
        { label: "Demo Bookings", before: 2, after: 15, unit: "/month" },
        { label: "Closed Deals", before: 0, after: 3, unit: "" },
        { label: "Deal Value", before: 0, after: 18000000, unit: "₦" },
      ],
      testimonialQuote:
        "We closed our biggest deal ever from a LinkedIn connection Bekky helped me nurture. The ROI has been incredible.",
    },

    featured: true,
  },
];
