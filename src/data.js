// Navigation links
export const navLinks = [
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Blog', href: '#blog' },
  { name: 'Contact', href: '#contact' },
];

// Hero section
export const heroData = {
  badge: 'Trusted by 10,000+ Companies',
  title: 'Build Better Products With',
  highlight: 'Nexify',
  description: 'The all-in-one platform to build, scale, and grow your SaaS business. Used by 10,000+ companies worldwide.',
  ctaPrimary: 'Start Free Trial',
  ctaSecondary: 'Watch Demo',
  stats: [
    { number: '10K+', label: 'Active Users' },
    { number: '99.9%', label: 'Uptime' },
    { number: '4.9', label: 'Average Rating' },
  ],
};

// Product features
export const featuresData = [
  {
    id: 1,
    title: 'Lightning Fast',
    description: 'Optimized for speed with sub-second response times.',
  },
  {
    id: 2,
    title: 'Secure by Default',
    description: 'Enterprise-grade security with end-to-end encryption.',
  },
  {
    id: 3,
    title: 'Real-time Analytics',
    description: 'Track every metric that matters to your business.',
  },
  {
    id: 4,
    title: 'AI-Powered',
    description: 'Smart automation that learns and adapts to your workflow.',
  },
  {
    id: 5,
    title: 'Global Scale',
    description: 'Deploy anywhere with 50+ global data centers.',
  },
  {
    id: 6,
    title: 'Beautiful UI',
    description: 'Pixel-perfect design that delights your users.',
  },
];

// Pricing plans
export const pricingData = {
  monthly: [
    {
      id: 1,
      name: 'Starter',
      price: 29,
      description: 'Perfect for small teams',
      popular: false,
      features: [
        '5 team members',
        '10 projects',
        'Basic analytics',
        '24/7 support',
        '100GB storage',
      ],
      cta: 'Get Started',
    },
    {
      id: 2,
      name: 'Professional',
      price: 79,
      description: 'Best for growing companies',
      popular: true,
      features: [
        '20 team members',
        'Unlimited projects',
        'Advanced analytics',
        'Priority support',
        '500GB storage',
        'Custom integrations',
      ],
      cta: 'Start Free Trial',
    },
    {
      id: 3,
      name: 'Enterprise',
      price: 199,
      description: 'For large organizations',
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited projects',
        'Custom analytics',
        'Dedicated support',
        'Unlimited storage',
        'White-label solution',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
    },
  ],
  yearly: [
    {
      id: 1,
      name: 'Starter',
      price: 290,
      description: 'Perfect for small teams',
      popular: false,
      features: [
        '5 team members',
        '10 projects',
        'Basic analytics',
        '24/7 support',
        '100GB storage',
      ],
      cta: 'Get Started',
    },
    {
      id: 2,
      name: 'Professional',
      price: 790,
      description: 'Best for growing companies',
      popular: true,
      features: [
        '20 team members',
        'Unlimited projects',
        'Advanced analytics',
        'Priority support',
        '500GB storage',
        'Custom integrations',
      ],
      cta: 'Start Free Trial',
    },
    {
      id: 3,
      name: 'Enterprise',
      price: 1990,
      description: 'For large organizations',
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited projects',
        'Custom analytics',
        'Dedicated support',
        'Unlimited storage',
        'White-label solution',
        'SLA guarantee',
      ],
      cta: 'Contact Sales',
    },
  ],
};

// Feature comparison table
export const comparisonData = {
  headers: ['Feature', 'Starter', 'Professional', 'Enterprise'],
  rows: [
    { feature: 'Team Members', values: ['5', '20', 'Unlimited'] },
    { feature: 'Projects', values: ['10', 'Unlimited', 'Unlimited'] },
    { feature: 'Storage', values: ['100GB', '500GB', 'Unlimited'] },
    { feature: 'Analytics', values: ['Basic', 'Advanced', 'Custom'] },
    { feature: 'Support', values: ['24/7', 'Priority', 'Dedicated'] },
    { feature: 'Integrations', values: ['❌', '✅', '✅'] },
    { feature: 'White-label', values: ['❌', '❌', '✅'] },
    { feature: 'SLA Guarantee', values: ['❌', '❌', '✅'] },
  ],
};

// Testimonials
export const testimonialsData = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO, TechFlow',
    avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    rating: 5,
    text: 'Nexify transformed how we build products. The automation features alone saved us 20+ hours per week.',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Product Manager, CloudScale',
    avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    rating: 5,
    text: 'The best SaaS platform we have ever used. The analytics dashboard gives us insights we never had before.',
  },
  {
    id: 3,
    name: 'Emily Davis',
    role: 'Founder, DesignHub',
    avatar: 'https://randomuser.me/api/portraits/women/3.jpg',
    rating: 4,
    text: 'Incredible platform with amazing support. Our team productivity increased by 40% within the first month.',
  },
  {
    id: 4,
    name: 'James Wilson',
    role: 'CTO, DataCore',
    avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
    rating: 5,
    text: 'Security, speed, and scalability - Nexify delivers on all fronts. Highly recommended for any SaaS business.',
  },
];

// FAQ data
export const faqData = [
  {
    id: 1,
    question: 'What is Nexify?',
    answer: 'Nexify is an all-in-one SaaS platform that helps businesses build, scale, and grow their products with powerful tools and automation.',
  },
  {
    id: 2,
    question: 'How do I get started?',
    answer: 'Simply sign up for a free trial, choose your plan, and start building immediately. No credit card required for the 14-day trial.',
  },
  {
    id: 3,
    question: 'Can I switch plans later?',
    answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes are prorated and take effect immediately.',
  },
  {
    id: 4,
    question: 'Is my data secure?',
    answer: 'Absolutely. We use enterprise-grade encryption, secure data centers, and regular security audits to protect your data.',
  },
  {
    id: 5,
    question: 'Do you offer support?',
    answer: 'Yes, we offer 24/7 support for all plans, with priority support for Professional and Enterprise customers.',
  },
  {
    id: 6,
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers. Enterprise plans can also arrange invoice-based billing.',
  },
];

// Blog posts
export const blogData = [
  {
    id: 1,
    title: '10 Ways to Scale Your SaaS Business',
    excerpt: 'Learn proven strategies to grow your SaaS from startup to enterprise.',
    category: 'Growth',
    date: 'June 25, 2026',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/saas1/400/300',
    slug: 'scale-saas-business',
  },
  {
    id: 2,
    title: 'The Future of AI in Product Development',
    excerpt: 'How artificial intelligence is revolutionizing how we build software.',
    category: 'AI',
    date: 'June 20, 2026',
    readTime: '4 min read',
    image: 'https://picsum.photos/seed/ai2/400/300',
    slug: 'future-ai-product-development',
  },
  {
    id: 3,
    title: 'Building a Design System for SaaS Products',
    excerpt: 'Create scalable and consistent UI components for your product.',
    category: 'Design',
    date: 'June 15, 2026',
    readTime: '6 min read',
    image: 'https://picsum.photos/seed/design3/400/300',
    slug: 'design-system-saas',
  },
];

// Footer links
export const footerData = {
  company: {
    name: 'Nexify',
    description: 'The all-in-one SaaS platform for modern businesses.',
  },
  links: {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Integrations', href: '#' },
      { name: 'Changelog', href: '#' },
    ],
    company: [
      { name: 'About', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#blog' },
      { name: 'Contact', href: '#contact' },
    ],
    resources: [
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Status', href: '#' },
    ],
  },
  social: [
    { 
      name: 'Twitter', 
      icon: 'twitter',  // Use string identifiers
      href: 'https://twitter.com/nexify' 
    },
    { 
      name: 'LinkedIn', 
      icon: 'linkedin', 
      href: 'https://linkedin.com/company/nexify' 
    },
    { 
      name: 'GitHub', 
      icon: 'github', 
      href: 'https://github.com/nexify' 
    },
    { 
      name: 'YouTube', 
      icon: 'youtube', 
      href: 'https://youtube.com/@nexify' 
    },
  ],
};

// Contact info
export const contactData = {
  email: 'hello@nexify.com',
  phone: '+1 (555) 123-4567',
  address: '123 Tech Street, San Francisco, CA 94105',
  socialLinks: [
    { 
      name: 'Twitter', 
      icon: 'twitter', 
      href: 'https://twitter.com/nexify' 
    },
    { 
      name: 'LinkedIn', 
      icon: 'linkedin', 
      href: 'https://linkedin.com/company/nexify' 
    },
    { 
      name: 'GitHub', 
      icon: 'github', 
      href: 'https://github.com/nexify' 
    },
    { 
      name: 'YouTube', 
      icon: 'youtube', 
      href: 'https://youtube.com/@nexify' 
    },
  ],
};