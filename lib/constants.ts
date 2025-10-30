export const navItems = [
  { name: "Home", href: "/" },
  { name: "Programs", href: "./#programs" },
  { name: "About", href: "./#why-choose-us" },
  { name: "Pricing", href: "./#pricing" },
  { name: "courses", href: "courses" },
  { name: "Contact", href: "./#contact" },
];

export const programs = [
  {
    title: "Web Development",
    description:
      "Introduction to Web Development and learn from our experts on Web, Web Security, URLs, Protocols and more.",
    image: "/web-dev-fr.jpg",
  },
  {
    title: "WordPress Development",
    description:
      "Learn to build websites using WordPress and its components through WordPress",
    image: "/wp.png",
  },
  {
    title: "UI/UX Design",
    description:
      "Learn to create wireframes and prototypes, and understand user needs, while mastering the visual aspects of design",
    image: "/ux.jpg",
  },
  {
    title: "React & Next.js",
    description:
      "Master modern React from beginner to advanced! Next.js, Context API, React Query, Redux, Tailwind, advanced patterns",
    image: "/next.jpg",
  },
];

export const testimonials = [
  {
    name: "Sarah M.",
    story: "I lost 20lbs in 3 months with this program!",
    details:
      "The personalized training and nutrition plan made all the difference. I feel stronger and more confident than ever.",
    image: "/sarah.jpg",
    rating: 5,
  },
  {
    name: "John D.",
    story: "The trainers push me beyond my limits in a healthy way.",
    details:
      "Professional, motivating, and results-driven. I've gained muscle and improved my overall fitness significantly.",
    image: "/john.jpg",
    rating: 4,
  },
  {
    name: "Emily R.",
    story: "Flexible scheduling made it possible to stay consistent.",
    details:
      "As a busy mom, the online sessions and flexible timing helped me maintain my fitness routine without stress.",
    image: "/emily.jpg",
    rating: 5,
  },
];

export const plans = [
  {
    name: "Basic",
    price: 29,
    period: "month",
    description: "Perfect for getting started with fitness",
    features: [
      "Gym Access",
      "Basic Equipment Usage",
      "Locker Room Access",
      "Mobile App Access",
      "Progress Tracking",
    ],
    cta: "Join Now",
    popular: false,
  },
  {
    name: "Pro",
    price: 59,
    period: "month",
    description: "Most popular choice for serious fitness enthusiasts",
    features: [
      "Everything in Basic",
      "4 Personal Training Sessions",
      "Group Classes",
      "Nutrition Consultation",
      "Priority Support",
      "Custom Workout Plans",
    ],
    cta: "Join Now",
    popular: true,
  },
  {
    name: "Elite",
    price: 99,
    period: "month",
    description: "Complete fitness transformation package",
    features: [
      "Everything in Pro",
      "Unlimited Training Sessions",
      "Personal Nutrition Coach",
      "Online Classes Access",
      "24/7 Gym Access",
      "Recovery & Wellness Sessions",
      "VIP Member Benefits",
    ],
    cta: "Join Now",
    popular: false,
  },
];
