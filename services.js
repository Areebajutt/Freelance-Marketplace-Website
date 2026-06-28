// Mock database for Lumina Freelance Marketplace

const sellers = {
  "alex-rivera": {
    id: "alex-rivera",
    name: "Alex Rivera",
    title: "Senior UI/UX & Brand Designer",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    bio: "Passionate designer with 8+ years of experience helping startups and enterprise brands build beautiful, human-centered digital products. Specializing in design systems, mobile apps, and interactive web experiences.",
    rating: 4.9,
    reviewsCount: 142,
    completedProjects: 312,
    responseTime: "1 hour",
    languages: ["English", "Spanish"],
    skills: ["UI/UX Design", "Figma", "Design Systems", "Web Design", "Mobile App Design", "Branding"],
    memberSince: "Jan 2021"
  },
  "sophia-chen": {
    id: "sophia-chen",
    name: "Sophia Chen",
    title: "Full Stack Web Developer & Architect",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    coverImage: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80",
    bio: "Software developer specialized in React, Node.js, and modern CSS/HTML architecture. I construct robust, scalable, and ultra-performant web applications. Let's transform your creative vision into highly clean, maintainable code.",
    rating: 4.8,
    reviewsCount: 98,
    completedProjects: 184,
    responseTime: "2 hours",
    languages: ["English", "Mandarin"],
    skills: ["React", "Node.js", "JavaScript", "HTML5/CSS3", "Vite", "SQL", "Web Performance Optimization"],
    memberSince: "Mar 2022"
  },
  "marcus-vance": {
    id: "marcus-vance",
    name: "Marcus Vance",
    title: "Conversion Copywriter & Content Strategist",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    bio: "Copywriter focused on converting casual visitors into loyal customers. I craft landing pages, email sequences, and SEO-optimized blog posts that drive massive engagement and boost overall business sales.",
    rating: 5.0,
    reviewsCount: 76,
    completedProjects: 120,
    responseTime: "3 hours",
    languages: ["English"],
    skills: ["Copywriting", "SEO Optimization", "Content Strategy", "Email Marketing", "Landing Pages", "Social Media Copy"],
    memberSince: "Jul 2022"
  },
  "elena-rodriguez": {
    id: "elena-rodriguez",
    name: "Elena Rodriguez",
    title: "Video Editor & 3D Motion Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    bio: "Cinematic editor and motion graphics artist. I produce stunning promotional videos, social media reels, and high-impact 3D logo animations that capture and hold user attention. Experience with Premiere Pro, After Effects, and Cinema4D.",
    rating: 4.7,
    reviewsCount: 64,
    completedProjects: 95,
    responseTime: "4 hours",
    languages: ["English", "Portuguese"],
    skills: ["Video Editing", "After Effects", "Cinema4D", "Motion Graphics", "Color Grading", "Promo Videos"],
    memberSince: "Nov 2023"
  }
};

const services = [
  {
    id: "srv-01",
    title: "High-Fidelity UI/UX Design for Mobile & Web Products",
    description: "Are you looking for a modern, sleek, and intuitive UI/UX design that will capture your audience's attention? I will create a fully customized, high-fidelity Figma prototype for your mobile app or web platform. I focus on creating seamless user journeys, elegant layouts, and accessible interfaces tailored to your exact target audience.",
    category: "design",
    rating: 4.9,
    price: 350,
    deliveryTime: "5 Days",
    sellerId: "alex-rivera",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=600&q=80",
    features: [
      "Custom Wireframes & Mockups",
      "Interactive Figma Prototype",
      "Comprehensive Design System (tokens, components)",
      "Developer Handoff Support",
      "Up to 3 Revision Rounds"
    ],
    packages: {
      basic: {
        title: "Starter Layout",
        price: 350,
        description: "Up to 3 high-fidelity mobile or web screen designs. Includes wireframe, basic interactive prototype, and asset source file.",
        delivery: "3 Days",
        revisions: "2 Revisions",
        features: ["3 Screens", "Figma Source File", "Interactive Prototype", "Commercial Use"]
      },
      standard: {
        title: "Standard Product",
        price: 750,
        description: "Up to 8 interactive screens with custom visual style, responsive components, detailed system guide, and standard developer handoff.",
        delivery: "5 Days",
        revisions: "4 Revisions",
        features: ["8 Screens", "Figma Source File", "Interactive Prototype", "Design Assets Package", "Commercial Use"]
      },
      premium: {
        title: "Elite Digital System",
        price: 1400,
        description: "Complete design project up to 15 screens. Includes high-fidelity prototypes, complete custom design system, asset library, and 30-day developer support.",
        delivery: "8 Days",
        revisions: "Unlimited Revisions",
        features: ["15 Screens", "Full Figma Source File", "Interactive Prototype", "Detailed Design System Doc", "Premium Assets", "30-Day Support", "Commercial Use"]
      }
    },
    faqs: [
      { q: "What files do you deliver in the final package?", a: "I deliver organized, fully componentized Figma files, exports of all design assets in PDF/SVG/PNG formats, and a web link to the interactive prototype." },
      { q: "Do you write frontend code for these designs?", a: "No, this service is focused purely on UI/UX research and visual designs. However, my designs follow HTML/CSS principles for a seamless handoff to developers." },
      { q: "Can we sign an NDA prior to sharing information?", a: "Yes, I am happy to review and sign Non-Disclosure Agreements for custom agency or corporate projects." }
    ],
    reviews: [
      { name: "John Miller", rating: 5, date: "June 12, 2026", text: "Alex's work is absolutely exceptional. The attention to detail and design system documentation saved our engineering team weeks of visual layout decisions. Highly recommended!", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" },
      { name: "Clara Dupont", rating: 4.8, date: "May 28, 2026", text: "Very professional designer. The custom layouts look beautiful. It took a day longer than scheduled, but the final output was worth the wait.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" }
    ]
  },
  {
    id: "srv-02",
    title: "Premium Website Development with React & Custom CSS",
    description: "Looking for an ultra-fast, premium website built with state-of-the-art tech? I will code your web application from scratch using React (Vite) and clean, responsive vanilla CSS. Every component is optimized for performance, SEO-friendly, and fully accessible. I don't use heavy frameworks or pre-made templates; your site will be uniquely hand-crafted for high visual appeal and speed.",
    category: "development",
    rating: 4.8,
    price: 499,
    deliveryTime: "7 Days",
    sellerId: "sophia-chen",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
    features: [
      "Custom React Architecture",
      "Pixel-Perfect responsive CSS Layouts",
      "SEO Metadata & Structured Data",
      "Optimized Assets & Web Performance",
      "14 Days Post-Launch Support"
    ],
    packages: {
      basic: {
        title: "Landing Page",
        price: 499,
        description: "A single, highly optimized visual landing page. Includes smooth scrolling animations, contact form integration, and basic SEO meta tags.",
        delivery: "4 Days",
        revisions: "3 Revisions",
        features: ["1 Page", "Responsive Layout", "Contact Form Setup", "SEO Metas", "Source Code Files"]
      },
      standard: {
        title: "Multi-Page Site",
        price: 899,
        description: "Up to 5 custom React pages. Includes animations, dynamic data fetching, dark/light theme options, and custom form validation.",
        delivery: "7 Days",
        revisions: "5 Revisions",
        features: ["5 Pages", "Dark/Light Mode Theme", "Custom Validations", "Framer/CSS Animations", "SEO Optimized", "Source Code Files"]
      },
      premium: {
        title: "Elite Web Application",
        price: 1599,
        description: "A full-fledged dynamic web application. Includes multi-page routing, state management, dashboard UI, API integration, and deployment support.",
        delivery: "12 Days",
        revisions: "Unlimited Revisions",
        features: ["Up to 10 Pages", "State Management Integration", "API integrations", "Interactive Dashboard", "Free Domain Deployment", "30-Day Support", "Source Code Files"]
      }
    },
    faqs: [
      { q: "Is the final site responsive on mobile screens?", a: "Absolutely. I use a mobile-first responsive approach utilizing CSS Flexbox and CSS Grid, ensuring it displays beautifully on all screens." },
      { q: "Do you assist with deploying the website live?", a: "Yes. I will help deploy your site to platforms like Vercel, Netlify, or Github Pages as part of the package." }
    ],
    reviews: [
      { name: "Robert K.", rating: 5, date: "June 20, 2026", text: "Sophia delivered a lighting-fast React website. The codebase is incredibly clean and easily readable. Performance scored 99% on Lighthouse. I am thrilled!", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80" },
      { name: "Sarah M.", rating: 4.5, date: "June 05, 2026", text: "Sophia did a great job translating our design mockups into code. Her communication throughout the process was transparent and consistent.", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=80&q=80" }
    ]
  },
  {
    id: "srv-03",
    title: "High-Converting Sales Landing Page Copywriting",
    description: "Your landing page has only 5 seconds to capture a lead. I write conversion-focused, persuasive landing page copy that highlights your unique value proposition and drives readers directly to your CTA buttons. Using psychological triggers and SEO research, I transform weak messaging into highly persuasive business narratives.",
    category: "writing",
    rating: 5.0,
    price: 180,
    deliveryTime: "3 Days",
    sellerId: "marcus-vance",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=600&q=80",
    features: [
      "Target Audience & Competitor Research",
      "Persuasive Headline Hook Variations",
      "Clear call-to-action (CTA) Optimization",
      "SEO Keyword Integration",
      "Layout & Wireframe Suggestions"
    ],
    packages: {
      basic: {
        title: "Short Form Pitch",
        price: 180,
        description: "Up to 400 words of copy. Includes headline hooks, subheadings, key bullet features, and 1 CTA text.",
        delivery: "2 Days",
        revisions: "2 Revisions",
        features: ["Up to 400 Words", "1 Target Keyword", "Competitor Review", "Commercial Copy"]
      },
      standard: {
        title: "Conversion Page",
        price: 320,
        description: "Full-length sales landing page copy up to 1000 words. Contains pain point narrative, social proof prompts, FAQ copy, and wireframe structural guides.",
        delivery: "3 Days",
        revisions: "4 Revisions",
        features: ["Up to 1000 Words", "3 Target Keywords", "Layout Wireframe Notes", "SEO Headings Structure", "Commercial Copy"]
      },
      premium: {
        title: "Ultimate Launch Bundle",
        price: 550,
        description: "Full sales landing page copy (unlimited words) + a 3-part email sequence for follow-up conversions and high-impact lead-magnet copy.",
        delivery: "5 Days",
        revisions: "Unlimited Revisions",
        features: ["Complete Page Copy", "3-Part Follow-up Emails", "Lead Magnet Hook Copy", "Competitor Audit", "Unlimited Keywords", "Commercial Copy"]
      }
    },
    faqs: [
      { q: "What research do you perform before writing?", a: "I audit your competitor's marketing copy, research target forums for actual user language, and identify core objections to address in the copy." },
      { q: "Do you supply the design files as well?", a: "No, I deliver the copy in structured Google Docs/Word format with headings and visual spacing guides, making it easy for a designer to lay out." }
    ],
    reviews: [
      { name: "Michael Vance", rating: 5, date: "June 25, 2026", text: "Marcus is a writing genius. Our conversion rate increased by 4.2% within two weeks of updating our landing page copy to his written text. Incredible results!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" },
      { name: "Emily Peters", rating: 5, date: "June 18, 2026", text: "Amazing copy. He understood our complicated SaaS product immediately and condensed it into simple, compelling sentences.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" }
    ]
  },
  {
    id: "srv-04",
    title: "Cinematic Product Promo Videos & 3D Logo Animation",
    description: "Stand out on social media with premium, eye-catching visual effects. I create high-end video promos and sleek 3D motion graphic sequences for tech products, agencies, and e-commerce stores. Using cutting-edge tools, I construct narrative structures, sound design elements, and custom typography animations that make your product look stellar.",
    category: "video",
    rating: 4.7,
    price: 250,
    deliveryTime: "4 Days",
    sellerId: "elena-rodriguez",
    image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=600&q=80",
    features: [
      "Full HD 1080p rendering (4K options)",
      "Kinetic Typography & Text Animation",
      "Licensed Royalty-Free Background Track",
      "Sleek Visual transitions & Color Grading",
      "Custom Brand Identity Branding"
    ],
    packages: {
      basic: {
        title: "Logo Reveal",
        price: 250,
        description: "A 5 to 10-second high-impact custom 3D logo reveal. Includes background audio design and transparent files.",
        delivery: "2 Days",
        revisions: "2 Revisions",
        features: ["10-sec Running Time", "Sound Design", "Transparent Background Output", "Commercial Use"]
      },
      standard: {
        title: "Social Media Promo",
        price: 450,
        description: "Up to 30 seconds of high-fidelity cinematic video promo. Includes kinetic title card, voice-over sync, and visual edits.",
        delivery: "4 Days",
        revisions: "3 Revisions",
        features: ["30-sec Running Time", "Cinematic Visuals", "Audio Mix & Music", "Text overlays", "Commercial Use"]
      },
      premium: {
        title: "Epic Commercial Edit",
        price: 850,
        description: "Up to 60 seconds of broadcast-ready promotional video. Custom 3D animations, bespoke sound design, custom voiceover addition, and 4K output.",
        delivery: "6 Days",
        revisions: "5 Revisions",
        features: ["60-sec Running Time", "4K Video Resolution", "Bespoke 3D Graphics", "Voiceover Recording Include", "Premium Sound Effects", "Commercial Use"]
      }
    },
    faqs: [
      { q: "Do you supply stock footage if I don't have clips?", a: "Yes, I have access to extensive libraries of premium, high-quality licensed stock videos and graphics that we can use." },
      { q: "Can you deliver vertical formats for Instagram/TikTok?", a: "Yes, standard and premium packages can include vertical formats (9:16) as a configuration option." }
    ],
    reviews: [
      { name: "David Wu", rating: 4.8, date: "June 27, 2026", text: "Elena is a fantastic artist. Her transitions are incredibly slick and she synchronized the background tracks perfectly with the motion pacing.", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80" },
      { name: "Luiz P.", rating: 4.5, date: "May 10, 2026", text: "Great animation output. Communications were a bit slow but the 3D logo render she created was exactly what our brand needed.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" }
    ]
  },
  {
    id: "srv-05",
    title: "Comprehensive SEO Audit & Strategy Blueprint",
    description: "Why is your site not ranking? Let's fix it. I will conduct a thorough technical and content-based SEO audit of your website. I analyze site speed, crawling issues, backlinks, keyword rankings, and competitor strategies to build a step-by-step roadmap to rank your pages on search engines.",
    category: "marketing",
    rating: 4.9,
    price: 199,
    deliveryTime: "4 Days",
    sellerId: "marcus-vance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
    features: [
      "Technical Crawling Audit",
      "Page Speed & Accessibility Review",
      "In-depth Backlink Analysis",
      "Keyword Opportunity Report",
      "Competitor Gap Analysis"
    ],
    packages: {
      basic: {
        title: "Technical Scan",
        price: 199,
        description: "PDF report detailing all technical site errors, crawling blocks, broken page links, and high-level optimization tips.",
        delivery: "3 Days",
        revisions: "1 Revision",
        features: ["Site Audit Report", "Technical Error List", "Action Items Outline"]
      },
      standard: {
        title: "Strategic SEO Plan",
        price: 399,
        description: "Full Technical Audit + Keyword Gap Analysis mapping your top 3 competitors. Includes metadata optimization recommendations and schema markup advice.",
        delivery: "4 Days",
        revisions: "3 Revisions",
        features: ["Site Audit Report", "Keyword Strategy Plan", "3 Competitors Audited", "Schema Markup Guide", "30-min Video Debrief"]
      },
      premium: {
        title: "Ultimate SEO & Content Growth",
        price: 699,
        description: "Complete SEO Audit + 6-Month Content Roadmap + Competitor Gap Analysis. I will write optimization copy for your 5 primary service landing pages.",
        delivery: "7 Days",
        revisions: "5 Revisions",
        features: ["Site Audit Report", "6-Month Content Plan", "5 Competitors Audited", "5 Pages Content Optimization", "Two 30-min Video Debriefs", "Priority Support"]
      }
    },
    faqs: [
      { q: "Do you log into my WordPress or CMS to make changes?", a: "For the basic and standard plans, I provide the implementation blueprints. For the premium plan, I can log in and apply the optimizations directly upon request." },
      { q: "Do you guarantee page 1 rankings on Google?", a: "No honest SEO professional can guarantee rankings as search algorithms change constantly. However, my blueprints follow established white-hat guidelines that consistently improve site rankings." }
    ],
    reviews: [
      { name: "Amanda T.", rating: 5, date: "June 24, 2026", text: "The detail in this audit was jaw-dropping. Marcus found technical errors we didn't know existed, and fixing them doubled our search traffic in a month.", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" }
    ]
  },
  {
    id: "srv-06",
    title: "Custom Brand Identity Design & Logo Kits",
    description: "Create a memorable corporate identity. I design custom, professional brand identity systems containing logos, color palettes, visual guidelines, typography sets, and stationary elements. I work closely with your brand vision to establish an aesthetic that resonates with clients and builds authentic corporate trust.",
    category: "design",
    rating: 4.9,
    price: 290,
    deliveryTime: "4 Days",
    sellerId: "alex-rivera",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=600&q=80",
    features: [
      "Custom Logo Concept Iterations",
      "Curated Palette & Color System",
      "Typography styling standards",
      "Bespoke Brand Style Guideline PDF",
      "Print and Digital File Delivery"
    ],
    packages: {
      basic: {
        title: "Essential Logo",
        price: 290,
        description: "2 custom logo options. Deliverables include final high-resolution vector source files, secondary logo versions, and dark/light layouts.",
        delivery: "3 Days",
        revisions: "2 Revisions",
        features: ["2 Logo Options", "Vector Source Files", "Transparent PNGs", "Commercial Rights"]
      },
      standard: {
        title: "Complete Brand Kit",
        price: 490,
        description: "3 logo options + a custom brand style guide PDF including color systems, font combinations, business card layout designs, and social media banners.",
        delivery: "5 Days",
        revisions: "4 Revisions",
        features: ["3 Logo Options", "Brand Style Guide Book", "Business Card Template", "Social Banners Kit", "Vector Files", "Commercial Rights"]
      },
      premium: {
        title: "Elite Identity System",
        price: 890,
        description: "Complete corporate brand package: 4 logo designs, advanced brand guideline guide, stationary kits (letterheads, invoices), custom icon library, and brand pattern graphics.",
        delivery: "7 Days",
        revisions: "Unlimited Revisions",
        features: ["4 Logo Options", "Detailed Brand Book", "Stationary Assets Kit", "Custom Icon Set", "Brand Visual Patterns", "Priority Vector Support", "Commercial Rights"]
      }
    },
    faqs: [
      { q: "What is a brand style guide?", a: "It is a manual detailing how your logos, brand colors, custom patterns, and typographies must be styled and used across digital and print media." },
      { q: "Can you re-design an existing logo?", a: "Yes. I can refresh your current brand elements while maintaining structural concepts of your original identity." }
    ],
    reviews: [
      { name: "Robert G.", rating: 4.9, date: "June 15, 2026", text: "Alex developed a phenomenal brand visual identity. The brand style book is extremely extensive and professional. A+ service!", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80" }
    ]
  }
];

// Helper to query databases
const LuminaDB = {
  getServices: () => services,
  getSellers: () => sellers,
  getServiceById: (id) => services.find(s => s.id === id),
  getSellerById: (id) => sellers[id],
  getServicesBySeller: (sellerId) => services.filter(s => s.sellerId === sellerId),
  getServicesByCategory: (cat) => cat === "all" ? services : services.filter(s => s.category === cat)
};

// Export to window object for browser access
window.LuminaDB = LuminaDB;
