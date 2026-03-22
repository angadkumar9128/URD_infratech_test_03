import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { SUPPORTED_LANGUAGE_CODES } from './config/company';
import { translateText } from './services/translationService';

const baseTranslation = {
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    projects: 'Projects',
    blog: 'Blog',
    contact: 'Contact',
    admin: 'Admin'
  },
  hero: {
    title: 'Building Your Dreams with Precision',
    subtitle: 'URD Infratech: Excellence in Construction and Architecture',
    cta: 'Get a Free Quote',
    viewProjects: 'View Projects',
    servicesTitle: 'Our Expertise',
    servicesSubtitle: 'Comprehensive solutions for all your infrastructure needs',
    projectsTitle: 'Our Projects',
    projectsSubtitle: 'Showcasing our commitment to quality and innovation',
    blogTitle: 'Latest Insights',
    blogSubtitle: 'Stay updated with the latest trends in construction and design',
    aboutTitle: 'About Us',
    aboutSubtitle: 'Building the future of Bihar with quality and trust',
    contactTitle: 'Get in Touch',
    contactSubtitle: 'Have a project in mind? Let us build it together.'
  },
  footer: {
    quickLinks: 'Quick Links',
    services: 'Services',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    rights: 'All rights reserved.',
    aboutDesc: 'Leading construction and architecture firm in Bihar, dedicated to building high-quality residential and commercial spaces.',
    architecture: 'Architecture Design',
    residential: 'Residential Construction',
    commercial: 'Commercial Projects',
    interior: 'Interior Design',
    addressDetail: 'Near Mahamaya Hotel & Place, Bakrour, Bodhgaya, Bihar-824231'
  },
  stats: {
    projectsCompleted: 'Projects Completed',
    happyClients: 'Happy Clients',
    yearsExperience: 'Years Experience',
    teamMembers: 'Team Members'
  },
  services: {
    architectureTitle: 'Architecture',
    architectureDesc: 'Modern and functional designs tailored to your needs.',
    constructionTitle: 'Construction',
    constructionDesc: 'High-quality building services with premium materials.',
    interiorTitle: 'Interior Design',
    interiorDesc: 'Elegant interiors that reflect your personal style.',
    housePlanningTitle: '2D & 3D House Planning',
    housePlanningDesc: 'Detailed architectural blueprints and 3D visualizations to help you see your dream home before it is built.',
    permitsTitle: 'Permits & Approvals',
    permitsDesc: 'Hassle-free handling of all government permits and building approvals required for construction.',
    loansTitle: 'Loan Facilities',
    loansDesc: 'Assistance in securing home construction loans with flexible EMI options and low interest rates.',
    surveyingTitle: 'Land Surveying',
    surveyingDesc: 'Professional land measurement and surveying services using advanced digital equipment.',
    estimationTitle: 'Estimation & Costing',
    estimationDesc: 'Accurate cost projections and material estimations to keep your project within budget.',
    tenderTitle: 'Government Tender Works',
    tenderDesc: 'Expertise in executing government infrastructure projects and tender-based construction.',
    materialTitle: 'Material Supply',
    materialDesc: 'Reliable supply of high-quality construction materials at competitive wholesale prices.',
    floorPlans: 'Floor Plans',
    structuralDesign: 'Structural Design',
    walkthroughs: '3D Walkthroughs',
    vastu: 'Vastu Compliance',
    facades: 'Modern Facades',
    kitchens: 'Modular Kitchens',
    lighting: 'Lighting Design',
    landscape: 'Landscape Planning',
    municipal: 'Municipal Approval',
    noc: 'NOC Certificates',
    legal: 'Legal Documentation',
    sanctioning: 'Map Sanctioning',
    bankCoord: 'Bank Coordination',
    docAssist: 'Document Assistance',
    fastProcessing: 'Fast Processing',
    lowInterest: 'Low Interest Rates',
    topoSurvey: 'Topographical Survey',
    boundary: 'Boundary Mapping',
    digitalMeasure: 'Digital Measurement',
    leveling: 'Leveling',
    boq: 'Detailed BOQ',
    materialList: 'Material List',
    laborCosting: 'Labor Costing',
    budgetOpt: 'Budget Optimization',
    roadConst: 'Road Construction',
    publicBuild: 'Public Buildings',
    bridgeWorks: 'Bridge Works',
    contractMgmt: 'Contract Management',
    cementSteel: 'Cement & Steel',
    bricksSand: 'Bricks & Sand',
    electrical: 'Electrical Items',
    plumbing: 'Plumbing Supplies'
  },
  about: {
    ourStory: 'Our Story',
    legacyTitle: 'A Legacy of Quality and Trust',
    storyP1: 'Founded in 2015, URD Infratech (formerly known as Bihar Associates of Construction) has emerged as a leading infrastructure and construction services company in India.',
    storyP2: 'Our journey began with a simple vision to transform Bihar by delivering world-class engineering and architectural services.',
    storyP3: 'From drafting and structural design to approvals and project management, we offer a complete solution under one roof.',
    yearsExcellence: 'Years of Excellence',
    missionTitle: 'Our Mission',
    missionDesc: 'To be the first choice for every person who dreams of building their own space with quality, speed, and trust.',
    visionTitle: 'Our Vision',
    visionDesc: 'To become India’s most customer-centric construction platform.',
    coreValues: 'Our Core Values',
    principlesTitle: 'The Principles That Drive Us',
    integrityTitle: 'Integrity',
    integrityDesc: 'We conduct our business with ethics and transparency.',
    innovationTitle: 'Innovation',
    innovationDesc: 'We use modern technology and digital-first workflows.',
    excellenceTitle: 'Excellence',
    excellenceDesc: 'We aim for precision and quality in every project.',
    sustainabilityTitle: 'Sustainability',
    sustainabilityDesc: 'We are committed to responsible and sustainable growth.',
    ourTeam: 'Our Team',
    meetExperts: 'Meet the Experts Behind Your Dreams',
    ceoRole: 'Founder & CEO',
    pmRole: 'Project Manager',
    archRole: 'Lead Architect'
  },
  common: {
    learnMore: 'Learn More',
    readMore: 'Read More',
    loading: 'Loading...',
    send: 'Send Message',
    name: 'Full Name',
    email: 'Email Address',
    phone: 'Phone Number',
    message: 'Your Message',
    success: 'Message Sent Successfully!',
    subject: 'Subject',
    whatsappChat: 'WhatsApp Chat',
    emailUs: 'Email Us',
    askSomething: 'Ask something...',
    chatbotTitle: 'URD Assistant',
    chatbotOnline: 'Online now',
    chatbotGreeting: "Hello! I'm the URD Infratech assistant. Tell me what you need and I will help right away.",
    chatGeminiFallback: "I could not process that request.",
    chatUnableRespond: "Unable to respond right now. Please try again.",
    chatActionStartCalculator: "Start Cost Calculator",
    chatPromptCostCalculator: "Calculate construction cost",
    chatPromptServices: 'Show your services',
    chatPromptEstimate: 'How to get cost estimate?',
    chatPromptOngoing: 'Show ongoing projects',
    chatPromptProjects: 'Show ongoing projects',
    chatPromptLocation: 'Share office location',
    chatPrompt1200Cost: 'How much for 1200 sq ft house?',
    chatPromptOwnerWhatsApp: 'Talk to owner on WhatsApp',
    chatCalculatorStarted: "Cost calculator started. Choose house type: Basic (1), Standard (2), or Premium (3).",
    chatInvalidHouseType: "Please choose: Basic, Standard, or Premium.",
    chatAskArea: "Enter built-up area in sq ft (for example: 1200).",
    chatInvalidArea: "Please enter a valid numeric area in sq ft.",
    chatAskPincode: "Enter your 6-digit pincode.",
    chatInvalidPincode: "Please enter a valid 6-digit pincode.",
    chatAskFloors: "How many floors? Type a number or 'skip' for 1 floor.",
    chatInvalidFloors: "Please enter floors as a valid number (1 or more).",
    chatAskInterior: "Include interior work? (yes/no)",
    chatInvalidInterior: "Please answer yes or no.",
    chatCalculatorRestart: "I could not read all fields. Please start calculator again.",
    chatEstimateReady: "Here is your estimated construction cost with detailed breakup.",
    chatEstimateDisclaimer: "This is an estimated cost. Actual cost may vary based on site conditions. You can use Get Detailed Quote or Contact on WhatsApp.",
    chatCalculationFailed: "Unable to calculate right now. Please try again after some time.",
    chatCalculatorPaused: "Calculator paused. I can answer your other question now. Type 'calculate construction cost' to restart anytime.",
    whatsappMessage: 'Dear URD Infratech Team, I am interested in your services. Please connect me with the owner for discussion.',
    signIn: 'Sign In',
    logout: 'Logout',
    adminDashboard: 'Admin Dashboard',
    projects: 'Projects',
    blogs: 'Blogs',
    addProject: 'Add New Project',
    addBlog: 'Add New Blog',
    publishProject: 'Publish Project',
    publishBlog: 'Publish Blog',
    discussProject: 'Discuss Your Project',
    viewDetails: 'View Project Details',
    ongoing: 'Ongoing',
    completed: 'Completed',
    all: 'All',
    minRead: 'min read',
    areYouSure: 'Are you sure?',
    projectTitle: 'Project Title',
    description: 'Description',
    location: 'Location',
    imageUrls: 'Image URLs (comma separated)',
    blogTitle: 'Blog Title',
    contentMarkdown: 'Content (Markdown supported)',
    coverImageUrl: 'Cover Image URL',
    postNotFound: 'Post not found',
    projectNotFound: 'Project not found',
    backToProjects: 'Back to Projects',
    byAdmin: 'By Admin',
    headOffice: 'Head Office',
    interestedSimilar: 'Interested in a similar project?',
    mapsKeyRequired: 'Google Maps API Key Required',
    mapsKeyInstruction: 'Please add VITE_GOOGLE_MAPS_PLATFORM_KEY in your environment to enable map view.'
  }
};

const resources = Object.fromEntries(
  SUPPORTED_LANGUAGE_CODES.map((languageCode) => [
    languageCode,
    { translation: languageCode === 'en' ? baseTranslation : {} }
  ])
);

const flattenTranslations = (
  obj: Record<string, unknown>,
  prefix = '',
  output: Array<{ key: string; value: string }> = []
) => {
  Object.entries(obj).forEach(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof value === 'string') {
      output.push({ key: path, value });
      return;
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      flattenTranslations(value as Record<string, unknown>, path, output);
    }
  });
  return output;
};

const baseEntries = flattenTranslations(baseTranslation as Record<string, unknown>);
const translationLoading = new Map<string, Promise<void>>();
const translationReady = new Set<string>();

const normalizeLanguage = (languageCode: string) => (languageCode || 'en').toLowerCase().split('-')[0];

export const ensureLanguageTranslations = async (languageCode: string) => {
  const normalizedLanguage = normalizeLanguage(languageCode);
  if (normalizedLanguage === 'en') return;
  if (translationReady.has(normalizedLanguage)) return;

  const existing = translationLoading.get(normalizedLanguage);
  if (existing) {
    await existing;
    return;
  }

  const task = (async () => {
    for (const { key, value } of baseEntries) {
      const existingValue = i18n.getResource(normalizedLanguage, 'translation', key);
      if (typeof existingValue === 'string' && existingValue.trim().length > 0) continue;

      const translated = await translateText(value, normalizedLanguage);
      i18n.addResource(normalizedLanguage, 'translation', key, translated);
    }

    translationReady.add(normalizedLanguage);
  })()
    .catch((error) => {
      console.error(`Translation preload failed for language: ${normalizedLanguage}`, error);
    })
    .finally(() => {
      translationLoading.delete(normalizedLanguage);
    });

  translationLoading.set(normalizedLanguage, task);
  await task;
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: [...SUPPORTED_LANGUAGE_CODES],
    interpolation: { escapeValue: false },
    saveMissing: true,
    returnEmptyString: false,
    react: {
      bindI18n: 'languageChanged loaded',
      bindI18nStore: 'added'
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'preferredLang'
    }
  });

export default i18n;
