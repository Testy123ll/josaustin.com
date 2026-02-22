import { Home, Shield, Sparkles, Sprout, Wind, Target, Sun, Leaf } from "lucide-react";

export const siteConfig = {
  company: {
    name: "Jo's Pest Control & Lawn",
    shortName: "Jo's Pest & Lawn",
    phone: "(512) 628-8771",
    email: "admin@josaustin.com",
    address: "Austin, Texas",
    city: "Austin",
    yearFounded: "2018",
    logoUrl: "http://static1.squarespace.com/static/63b83236f80cb51013a53b90/t/6456c6c3064d0b4f68663aa7/1683408579273/Jo%27s+Logo+Master+-+No+Backgroud.png?format=1500w",
  },
  theme: {
    // Lawn and eco-friendly inspired theme
    primary: "120 40% 45%",     // Lime/Leaf Green
    accent: "30 50% 35%",       // Earth/Soil Brown
    background: "0 0% 100%",
    foreground: "240 10% 4%",
  },
  hero: {
    badge: "Licensed Pest Specialists",
    headline: "Jo's Pest Control in Austin, Texas",
    subheadline: "First-class pest control and lawn care services that keep the health of your family top of mind. Eco-friendly practices tailored for Austin.",
    ctaText: "Get Free Estimate",
    image: "https://images.squarespace-cdn.com/content/v1/63b83236f80cb51013a53b90/adf94e54-3f19-4bc0-9338-598c046878e1/jos+bg+1.png",
  },
  services: [
    {
      id: "pest-control",
      title: "Pest Control",
      description: "Bugs & insects can be a year round problem for Austin residents. Our pest control team will ensure only your family resides in your home.",
      icon: Home,
    },
    {
      id: "lawn-care",
      title: "Lawn Care & Fertilization",
      description: "Austin's variable climate can pose problems for your lawn. We provide the nutrients your grass needs to thrive.",
      icon: Sprout,
    },
    {
      id: "mosquito",
      title: "Mosquito Control",
      description: "Say goodbye to pesky mosquitoes and enjoy your outdoor spaces again with our targeted treatments.",
      icon: Wind,
    },
  ],  about: {
    sectionTitle: "About Us",
    headline: "Protecting Homes & Businesses",
    description:
      "We are committed to providing top-tier pest management for families and businesses. Our integrated approach ensures complete eradication while remaining safe for kids, pets, and the environment. We pride ourselves on reliability, transparent pricing, and lasting results.",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&q=80",
  },
  blog: {
    sectionTitle: "Pest Control Tips & News",
    articles: [
      {
        id: "1",
        title: "How to Keep Mosquitoes Away This Summer",
        excerpt:
          "Simple steps you can take around your yard to eliminate standing water and reduce mosquito populations.",
        date: "May 15, 2026",
        image: "https://images.unsplash.com/photo-1518563233816-5636b04f2168?auto=format&fit=crop&q=80",
      },
      {
        id: "2",
        title: "Signs You Might Have a Termite Problem",
        excerpt:
          "Don't let termites destroy your home. Learn the early warning signs to look out for.",
        date: "April 02, 2026",
        image: "https://images.unsplash.com/photo-1615555416049-d045d4a9ef3c?auto=format&fit=crop&q=80",
      },
      {
        id: "3",
        title: "Organic Pest Control vs. Traditional",
        excerpt:
          "Wondering if organic pest control is right for your family? We break down the pros and cons.",
        date: "March 20, 2026",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80",
      },
    ],
  },
  faqs: [
    {
      q: "Is your pest treatment safe for kids and pets?",
      a: "Absolutely. We use EPA-approved, family-friendly products that are tough on pests but gentle around children, pets, and your garden. Our technicians will walk you through every product we use before treatment begins.",
    },
    {
      q: "How does your 100% money-back guarantee work?",
      a: "If pests return between scheduled treatments, we'll come back and re-treat at no extra charge. If you're still not satisfied, we'll refund your last service payment—no questions asked.",
    },
    {
      q: "How quickly can you get to my home?",
      a: "We offer same-day service for emergencies and typically schedule routine inspections within 24–48 hours. We serve the greater metro area and surrounding suburbs.",
    },
    {
      q: "What pests are most common in this area?",
      a: "Homeowners most frequently deal with fire ants, roaches, scorpions, mosquitoes, termites, and rodents. Our treatment plans are specifically designed for local pest pressure.",
    },
    {
      q: "Do I need to leave my house during treatment?",
      a: "For most treatments, no. Our eco-friendly products allow you to stay home comfortably. For specific services like termite fumigation, we'll let you know in advance if any preparation is needed.",
    },
    {
      q: "How often should I schedule pest control service?",
      a: "We recommend quarterly treatments for year-round protection. However, we'll customize a plan based on your property, pest history, and budget during your free inspection.",
    },
  ],
  reviews: {
    averageRating: 5.0,
    totalReviews: 89,
    testimonials: [
      {
        id: 1,
        author: "Steven L.",
        rating: 5,
        text: "Great communication and easy to work with. They keep the pests away too! I highly recommend.",
      },
      {
        id: 2,
        author: "Austin F.",
        rating: 5,
        text: "Ryan was phenomenal. Very thorough and knowledgeable on treatment plans, and fixed our multiple issues with insects getting inside our house!",
      },
      {
        id: 3,
        author: "Ashley F.",
        rating: 5,
        text: "Jo’s was so quick to respond. They were thorough in their details, priced competitively, and very pleasant! The service was quick and easy.",
      }
    ]
  },
  team: [
    {
      name: "Ryan",
      role: "Pest & Lawn Technician",
      description: "Local to Austin and experienced in providing tailored, eco-friendly solutions.",
      image: "",
    }
  ],
  guarantees: [
    {
      title: "Eco-Friendly",
      description: "We use low impact products that breakdown in the environment safely.",
      icon: Leaf,
    },
    {
      title: "Licensed Professionals",
      description: "Our licensed specialists ensure products are applied effectively and safely.",
      icon: Target,
    },
    {
      title: "Punctual & Local",
      description: "Locally owned & operated, we work with your schedule.",
      icon: Sun,
    },
  ]
};
