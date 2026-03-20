import React, { useState, useEffect, useRef } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation,
  useNavigate,
  useParams
} from 'react-router-dom';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Send, 
  ChevronRight, 
  Globe, 
  User, 
  Plus, 
  Image as ImageIcon, 
  FileText, 
  Trash2, 
  Edit,
  ExternalLink,
  Loader2,
  Shield,
  Zap,
  Award,
  Leaf,
  Target,
  Eye,
  Home as HomeIcon,
  Layers,
  FileCheck,
  Banknote,
  Compass,
  Calculator,
  Briefcase,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './i18n';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { 
  auth, 
  db, 
  handleFirestoreError, 
  OperationType 
} from './firebase';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  onSnapshot, 
  doc, 
  getDoc, 
  setDoc,
  updateDoc,
  deleteDoc,
  Timestamp
} from 'firebase/firestore';
import { getGeminiResponse } from './services/geminiService';
import ReactMarkdown from 'react-markdown';

// --- Types ---
interface Project {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed';
  images: string[];
  location?: string;
  createdAt: string;
  authorId: string;
}

interface BlogPost {
  id: string;
  title: string;
  content: string;
  coverImage?: string;
  authorId: string;
  createdAt: string;
  tags?: string[];
}

interface UserProfile {
  email: string;
  role: 'admin' | 'user';
  displayName?: string;
}

// --- Components ---

const Navbar = ({ user, isAdmin }: { user: FirebaseUser | null, isAdmin: boolean }) => {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [showLangs, setShowLangs] = useState(false);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'bn', name: 'বাংলা' },
    { code: 'mr', name: 'मराठी' },
    { code: 'te', name: 'తెలుగు' },
    { code: 'ta', name: 'தமிழ்' },
    { code: 'gu', name: 'ગુજરાતી' },
    { code: 'ur', name: 'اردو' },
    { code: 'kn', name: 'ಕನ್ನಡ' },
    { code: 'or', name: 'ଓଡ଼ିଆ' },
    { code: 'ml', name: 'മലയാളം' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ' }
  ];

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.projects'), path: '/projects' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.contact'), path: '/contact' }
  ];

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      // Check if user exists in Firestore, if not create as 'user'
      const userDoc = await getDoc(doc(db, 'users', result.user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, 'users', result.user.uid), {
          email: result.user.email,
          role: 'user',
          displayName: result.user.displayName
        });
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/assets/Logo_image/URD_Infratech_01.png" className="h-12 w-auto" alt="URD Infratech Logo" />
            <span className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">URD <span className="text-emerald-600">Infratech</span></span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors">
                {link.name}
              </Link>
            ))}
            {isAdmin && (
              <Link to="/admin" className="text-sm font-medium text-emerald-600 border border-emerald-600 px-3 py-1 rounded-full hover:bg-emerald-50 transition-colors">
                {t('nav.admin')}
              </Link>
            )}
            
            <div className="relative">
              <button onClick={() => setShowLangs(!showLangs)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Globe className="w-5 h-5 text-gray-600" />
              </button>
              <AnimatePresence>
                {showLangs && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 overflow-hidden"
                  >
                    {languages.map(lang => (
                      <button 
                        key={lang.code}
                        onClick={() => { i18n.changeLanguage(lang.code); setShowLangs(false); }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors"
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user ? (
              <div className="flex items-center space-x-3">
                <img src={user.photoURL || ''} className="w-8 h-8 rounded-full border border-gray-200" alt="Avatar" />
                <button onClick={() => signOut(auth)} className="text-sm font-medium text-gray-600 hover:text-red-600">{t('common.logout')}</button>
              </div>
            ) : (
              <button onClick={handleLogin} className="flex items-center space-x-2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gray-800 transition-all">
                <User className="w-4 h-4" />
                <span>{t('common.signIn')}</span>
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button onClick={() => setShowLangs(!showLangs)} className="p-2 hover:bg-gray-100 rounded-full">
              <Globe className="w-5 h-5 text-gray-600" />
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-100 rounded-full">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map(link => (
                <Link 
                  key={link.path} 
                  to={link.path} 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-xl transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              {isAdmin && (
                <Link 
                  to="/admin" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-emerald-600 hover:bg-emerald-50 rounded-xl"
                >
                  {t('nav.admin')}
                </Link>
              )}
              {!user && (
                <button onClick={handleLogin} className="w-full text-left px-3 py-4 text-base font-medium text-gray-900 hover:bg-gray-50 rounded-xl">
                  {t('common.signIn')}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string, isBot: boolean }[]>([
    { text: "Hello! I'm the URD Infratech assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setLoading(true);

    const botResponse = await getGeminiResponse(userMsg);
    setMessages(prev => [...prev, { text: botResponse || "I'm sorry, I couldn't process that.", isBot: true }]);
    setLoading(false);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(t('common.whatsappMessage'));
    window.open("https://wa.me/9128949854?text=" + message, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-white w-[350px] sm:w-[400px] h-[500px] rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden mb-4"
          >
            <div className="bg-emerald-600 p-4 text-white flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold">URD Assistant</p>
                  <p className="text-[10px] opacity-80">Online</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)}><X className="w-5 h-5" /></button>
            </div>

            <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.isBot ? 'bg-white text-gray-800 shadow-sm' : 'bg-emerald-600 text-white'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex space-x-2 mb-3">
                <button onClick={openWhatsApp} className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full border border-emerald-100 flex items-center space-x-1">
                  <span>{t('common.whatsappChat')}</span>
                </button>
                <button onClick={() => window.location.href = 'mailto:info@urdinfratech.com'} className="text-[10px] bg-blue-50 text-blue-700 px-2 py-1 rounded-full border border-blue-100 flex items-center space-x-1">
                  <span>{t('common.emailUs')}</span>
                </button>
              </div>
              <div className="flex items-center space-x-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t('common.askSomething')}
                  className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500"
                />
                <button onClick={handleSend} className="bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-600 text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform active:scale-95"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img src="/assets/Logo_image/URD_Infratech_01.png" className="h-10 w-auto brightness-0 invert" alt="URD Infratech Logo" />
              <span className="text-xl font-bold tracking-tight">URD Infratech</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {t('footer.aboutDesc')}
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">{t('footer.quickLinks')}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">{t('nav.about')}</Link></li>
              <li><Link to="/services" className="hover:text-emerald-500 transition-colors">{t('nav.services')}</Link></li>
              <li><Link to="/projects" className="hover:text-emerald-500 transition-colors">{t('nav.projects')}</Link></li>
              <li><Link to="/blog" className="hover:text-emerald-500 transition-colors">{t('nav.blog')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">{t('footer.services')}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>{t('footer.architecture')}</li>
              <li>{t('footer.residential')}</li>
              <li>{t('footer.commercial')}</li>
              <li>{t('footer.interior')}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-6">{t('footer.contact')}</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>{t('footer.addressDetail')}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>+91 9570788317</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>biharassociatesofconstruction@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>© {new Date().getFullYear()} URD Infratech India Pvt Ltd. {t('footer.rights')}</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Pages ---

const Home = () => {
  const { t } = useTranslation();
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/construction/1920/1080" 
            className="w-full h-full object-cover brightness-50" 
            alt="Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/contact" className="bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-center hover:bg-emerald-700 transition-all transform hover:scale-105">
                {t('hero.cta')}
              </Link>
              <Link to="/projects" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-center hover:bg-white/20 transition-all">
                {t('hero.viewProjects')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: t('stats.projectsCompleted'), value: '150+' },
              { label: t('stats.happyClients'), value: '200+' },
              { label: t('stats.yearsExperience'), value: '15+' },
              { label: t('stats.teamMembers'), value: '50+' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl font-bold text-emerald-600 mb-2">{stat.value}</p>
                <p className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('hero.servicesTitle')}</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">{t('hero.servicesSubtitle')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t('services.architectureTitle'), desc: t('services.architectureDesc'), icon: <Edit className="w-6 h-6" /> },
              { title: t('services.constructionTitle'), desc: t('services.constructionDesc'), icon: <Plus className="w-6 h-6" /> },
              { title: t('services.interiorTitle'), desc: t('services.interiorDesc'), icon: <ImageIcon className="w-6 h-6" /> }
            ].map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{s.desc}</p>
                <Link to="/services" className="text-emerald-600 font-bold text-sm flex items-center">
                  {t('common.learnMore')} <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const Projects = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'completed'>('all');
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const q = query(collection(db, 'projects'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
      
      // Seed demo data if empty
      if (data.length === 0) {
        const demoProjects: any[] = [
          {
            title: "Luxury Residential Villa",
            description: "A premium 5-bedroom villa featuring modern architectural design, sustainable materials, and smart home integration. This project showcases our expertise in high-end residential construction with a focus on luxury and comfort.",
            status: "completed",
            images: [
              "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?auto=format&fit=crop&w=1200&q=80"
            ],
            location: "Bodhgaya, Gaya, Bihar",
            createdAt: new Date().toISOString(),
            authorId: "system"
          },
          {
            title: "Modern Commercial Hub",
            description: "An ongoing multi-storey commercial complex designed for retail outlets and corporate offices. The project features a glass facade, ample parking, and earthquake-resistant structure, setting a new benchmark for commercial spaces in Gaya.",
            status: "ongoing",
            images: [
              "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
            ],
            location: "Main Road, Gaya, Bihar",
            createdAt: new Date().toISOString(),
            authorId: "system"
          },
          {
            title: "Urban Apartment Complex",
            description: "A completed residential project consisting of 3BHK and 4BHK apartments. Focused on providing affordable yet high-quality living spaces with modern amenities like a gym, community hall, and 24/7 security.",
            status: "completed",
            images: [
              "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
            ],
            location: "Patna, Bihar",
            createdAt: new Date().toISOString(),
            authorId: "system"
          },
          {
            title: "Industrial Warehouse Facility",
            description: "A large-scale industrial warehouse project designed for efficient logistics and storage. Features high-load bearing floors, advanced fire safety systems, and sustainable lighting solutions.",
            status: "completed",
            images: [
              "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
              "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80"
            ],
            location: "Industrial Area, Gaya, Bihar",
            createdAt: new Date().toISOString(),
            authorId: "system"
          }
        ];
        demoProjects.forEach(async (p) => {
          await addDoc(collection(db, 'projects'), p);
        });
      }

      setProjects(data);
      setLoading(false);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'projects'));
    return () => unsubscribe();
  }, []);

  const filteredProjects = filter === 'all' ? projects : projects.filter(p => p.status === filter);

  const nextImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  };

  const prevImage = () => {
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1503387762-592dee582a7b?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover" 
            alt="Projects Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4">{t('hero.projectsTitle')}</h1>
            <p className="text-xl text-gray-300 font-light">{t('hero.projectsSubtitle')}</p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            {['all', 'ongoing', 'completed'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f as any)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === f ? 'bg-emerald-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
              >
                {t(`common.${f}`)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                key={project.id} 
                onClick={() => {
                  setSelectedProject(project);
                  setCurrentImageIndex(0);
                }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group cursor-pointer border border-gray-100"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={project.images[0] || 'https://picsum.photos/seed/project/800/600'} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md ${project.status === 'completed' ? 'bg-emerald-500/90 text-white' : 'bg-blue-500/90 text-white'}`}>
                      {t(`common.${project.status}`)}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="bg-white text-gray-900 px-6 py-2.5 rounded-full text-xs font-bold shadow-lg inline-block">{t('common.viewDetails')}</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex items-center text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-3">
                    <MapPin className="w-3 h-3 mr-1.5" />
                    <span>{project.location || 'Bihar, India'}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors leading-tight">{project.title}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden flex flex-col lg:flex-row shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Gallery */}
              <div className="relative w-full lg:w-3/5 h-[400px] lg:h-auto bg-gray-900 group">
                <AnimatePresence mode="wait">
                  <motion.img 
                    key={currentImageIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    src={selectedProject.images[currentImageIndex]} 
                    className="w-full h-full object-cover" 
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>
                
                {selectedProject.images.length > 1 && (
                  <>
                    <button 
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xl p-3 rounded-full text-white transition-all opacity-0 group-hover:opacity-100 z-10"
                    >
                      <ChevronRight className="w-6 h-6 rotate-180" />
                    </button>
                    <button 
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/30 backdrop-blur-xl p-3 rounded-full text-white transition-all opacity-0 group-hover:opacity-100 z-10"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    
                    {/* Thumbnail Strip */}
                    <div className="absolute bottom-6 left-0 right-0 px-6 flex justify-center space-x-2 overflow-x-auto no-scrollbar">
                      {selectedProject.images.map((img, i) => (
                        <button 
                          key={i} 
                          onClick={() => setCurrentImageIndex(i)}
                          className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${i === currentImageIndex ? 'border-emerald-500 scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                        >
                          <img src={img} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Content */}
              <div className="w-full lg:w-2/5 p-8 sm:p-12 overflow-y-auto flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${selectedProject.status === 'completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                    {selectedProject.status}
                  </span>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-400" />
                  </button>
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedProject.title}</h2>
                
                <div className="flex items-center text-emerald-600 text-sm font-medium mb-8">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>{selectedProject.location || 'Bihar, India'}</span>
                </div>

                <div className="prose prose-sm text-gray-600 leading-relaxed mb-12">
                  <p>{selectedProject.description}</p>
                </div>

                <div className="mt-auto pt-8 border-t border-gray-100">
                  <p className="text-xs text-gray-400 mb-4">{t('common.interestedSimilar')}</p>
                  <Link 
                    to="/contact" 
                    onClick={() => setSelectedProject(null)}
                    className="block w-full bg-emerald-600 text-white text-center py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all"
                  >
                    {t('common.discussProject')}
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const Blog = () => {
  const { t } = useTranslation();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'blogs'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
      setPosts(data);
      setLoading(false);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'blogs'));
    return () => unsubscribe();
  }, []);

  return (
    <div className="pt-20 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1454165833767-027ffea9e77b?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover brightness-50" 
            alt="Blog Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            {t('hero.blogTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto font-light"
          >
            {t('hero.blogSubtitle')}
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {posts.map(post => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group">
                <div className="relative h-80 rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={post.coverImage || 'https://picsum.photos/seed/blog/800/600'} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    alt={post.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-4 text-xs text-gray-400 font-medium">
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>5 {t('common.minRead')}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{post.title}</h2>
                  <p className="text-gray-500 line-clamp-2 leading-relaxed">{post.content.substring(0, 150)}...</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const Admin = ({ isAdmin }: { isAdmin: boolean }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'blogs'>('projects');
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  
  // Form states
  const [pTitle, setPTitle] = useState('');
  const [pDesc, setPDesc] = useState('');
  const [pStatus, setPStatus] = useState<'ongoing' | 'completed'>('ongoing');
  const [pImagesInput, setPImagesInput] = useState(''); // Comma separated URLs
  const [pLoc, setPLoc] = useState('');

  const [bTitle, setBTitle] = useState('');
  const [bContent, setBContent] = useState('');
  const [bCover, setBCover] = useState('');

  useEffect(() => {
    if (!isAdmin) navigate('/');
  }, [isAdmin]);

  useEffect(() => {
    const unsubP = onSnapshot(collection(db, 'projects'), (s) => {
      setProjects(s.docs.map(d => ({ id: d.id, ...d.data() } as Project)));
    });
    const unsubB = onSnapshot(collection(db, 'blogs'), (s) => {
      setBlogs(s.docs.map(d => ({ id: d.id, ...d.data() } as BlogPost)));
    });
    return () => { unsubP(); unsubB(); };
  }, []);

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const images = pImagesInput.split(',').map(url => url.trim()).filter(url => url !== '');
      await addDoc(collection(db, 'projects'), {
        title: pTitle,
        description: pDesc,
        status: pStatus,
        images: images.length > 0 ? images : ['https://picsum.photos/seed/project/800/600'],
        location: pLoc,
        createdAt: new Date().toISOString(),
        authorId: auth.currentUser?.uid
      });
      setPTitle(''); setPDesc(''); setPLoc(''); setPImagesInput('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'projects');
    }
  };

  const handleAddBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'blogs'), {
        title: bTitle,
        content: bContent,
        coverImage: bCover || 'https://picsum.photos/seed/blog/800/600',
        createdAt: new Date().toISOString(),
        authorId: auth.currentUser?.uid
      });
      setBTitle(''); setBContent(''); setBCover('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'blogs');
    }
  };

  const handleDelete = async (coll: string, id: string) => {
    if (!window.confirm(t('common.areYouSure'))) return;
    try {
      await deleteDoc(doc(db, coll, id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, coll);
    }
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-bold">{t('common.adminDashboard')}</h1>
          <div className="flex space-x-2 bg-white p-1 rounded-xl shadow-sm">
            <button onClick={() => setActiveTab('projects')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'projects' ? 'bg-emerald-600 text-white' : 'text-gray-500'}`}>{t('common.projects')}</button>
            <button onClick={() => setActiveTab('blogs')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'blogs' ? 'bg-emerald-600 text-white' : 'text-gray-500'}`}>{t('common.blogs')}</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-32">
              <h2 className="text-xl font-bold mb-6">{activeTab === 'projects' ? t('common.addProject') : t('common.addBlog')}</h2>
              {activeTab === 'projects' ? (
                <form onSubmit={handleAddProject} className="space-y-4">
                  <input value={pTitle} onChange={e => setPTitle(e.target.value)} placeholder={t('common.projectTitle')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm" required />
                  <textarea value={pDesc} onChange={e => setPDesc(e.target.value)} placeholder={t('common.description')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-32" required />
                  <select value={pStatus} onChange={e => setPStatus(e.target.value as any)} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm">
                    <option value="ongoing">{t('common.ongoing')}</option>
                    <option value="completed">{t('common.completed')}</option>
                  </select>
                  <input value={pLoc} onChange={e => setPLoc(e.target.value)} placeholder={t('common.location')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm" />
                  <textarea value={pImagesInput} onChange={e => setPImagesInput(e.target.value)} placeholder={t('common.imageUrls')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-24" />
                  
                  {/* Image Preview */}
                  {pImagesInput.trim() && (
                    <div className="flex space-x-2 overflow-x-auto pb-2 no-scrollbar">
                      {pImagesInput.split(',').map((url, i) => url.trim() && (
                        <div key={i} className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-gray-200">
                          <img src={url.trim()} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                        </div>
                      ))}
                    </div>
                  )}

                  <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">{t('common.publishProject')}</button>
                </form>
              ) : (
                <form onSubmit={handleAddBlog} className="space-y-4">
                  <input value={bTitle} onChange={e => setBTitle(e.target.value)} placeholder={t('common.blogTitle')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm" required />
                  <textarea value={bContent} onChange={e => setBContent(e.target.value)} placeholder={t('common.contentMarkdown')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-64" required />
                  <input value={bCover} onChange={e => setBCover(e.target.value)} placeholder={t('common.coverImageUrl')} className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm" />
                  <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-colors">{t('common.publishBlog')}</button>
                </form>
              )}
            </div>
          </div>

          {/* List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {activeTab === 'projects' ? projects.map(p => (
                <div key={p.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={p.images[0]} className="w-16 h-16 rounded-xl object-cover" alt="" />
                    <div>
                      <h3 className="font-bold text-gray-900">{p.title}</h3>
                      <p className="text-xs text-gray-400 capitalize">{p.status}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDelete('projects', p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                </div>
              )) : blogs.map(b => (
                <div key={b.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={b.coverImage} className="w-16 h-16 rounded-xl object-cover" alt="" />
                    <div>
                      <h3 className="font-bold text-gray-900">{b.title}</h3>
                      <p className="text-xs text-gray-400">{new Date(b.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDelete('blogs', b.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const About = () => {
  const { t } = useTranslation();
  
  const values = [
    { 
      title: t('about.integrityTitle'), 
      desc: t('about.integrityDesc'),
      icon: <Shield className="w-8 h-8 text-emerald-600" />
    },
    { 
      title: t('about.innovationTitle'), 
      desc: t('about.innovationDesc'),
      icon: <Zap className="w-8 h-8 text-emerald-600" />
    },
    { 
      title: t('about.excellenceTitle'), 
      desc: t('about.excellenceDesc'),
      icon: <Award className="w-8 h-8 text-emerald-600" />
    },
    { 
      title: t('about.sustainabilityTitle'), 
      desc: t('about.sustainabilityDesc'),
      icon: <Leaf className="w-8 h-8 text-emerald-600" />
    }
  ];

  const team = [
    { name: "Er. Abhishek Raj", role: t('about.ceoRole'), image: "https://picsum.photos/seed/ceo/400/400" },
    { name: "Er. Ritesh Kumar Thakur", role: t('about.pmRole'), image: "https://picsum.photos/seed/pm/400/400" },
    { name: "Ar. Sneha Singh", role: t('about.archRole'), image: "https://picsum.photos/seed/arch/400/400" }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/about-hero/1920/1080" 
            className="w-full h-full object-cover brightness-50" 
            alt="About Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            {t('hero.aboutTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto font-light"
          >
            {t('hero.aboutSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* History Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">{t('about.ourStory')}</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{t('about.legacyTitle')}</h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>{t('about.storyP1')}</p>
                <p>{t('about.storyP2')}</p>
                <p>{t('about.storyP3')}</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/history/800/800" 
                  className="w-full h-full object-cover" 
                  alt="Our History"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-5xl font-bold mb-2">10+</p>
                <p className="text-sm uppercase tracking-widest">{t('about.yearsExcellence')}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-8">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('about.missionTitle')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t('about.missionDesc')}
              </p>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{t('about.visionTitle')}</h3>
              <p className="text-gray-600 leading-relaxed">
                {t('about.visionDesc')}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">{t('about.coreValues')}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{t('about.principlesTitle')}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 hover:bg-emerald-600 hover:text-white transition-all group"
              >
                <div className="mb-6 group-hover:text-white transition-colors">
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{value.title}</h4>
                <p className="text-sm opacity-80 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">{t('about.ourTeam')}</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{t('about.meetExperts')}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative aspect-square rounded-3xl overflow-hidden mb-6">
                  <img 
                    src={member.image} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    alt={member.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <div className="text-white">
                      <p className="font-bold text-lg">{member.name}</p>
                      <p className="text-sm opacity-80">{member.role}</p>
                    </div>
                  </div>
                </div>
                <div className="text-center group-hover:hidden">
                  <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const BlogDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      const docRef = doc(db, 'blogs', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setPost({ id: docSnap.id, ...docSnap.data() } as BlogPost);
      }
      setLoading(false);
    };
    fetch();
  }, [id]);

  if (loading) return <div className="pt-40 flex justify-center"><Loader2 className="w-8 h-8 animate-spin text-emerald-600" /></div>;
  if (!post) return <div className="pt-40 text-center">{t('common.postNotFound')}</div>;

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <img src={post.coverImage} className="w-full h-[400px] object-cover rounded-3xl mb-12 shadow-xl" alt="" />
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{post.title}</h1>
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-12">
          <span>{t('common.byAdmin')}</span>
          <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="prose prose-emerald max-w-none">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

const Services = () => {
  const { t } = useTranslation();
  const services = [
    {
      title: t('services.housePlanningTitle'),
      desc: t('services.housePlanningDesc'),
      icon: <HomeIcon className="w-8 h-8 text-emerald-600" />,
      features: [t('services.floorPlans'), t('services.structuralDesign'), t('services.walkthroughs'), t('services.vastu')]
    },
    {
      title: t('services.interiorTitle'),
      desc: t('services.interiorDesc'),
      icon: <Layers className="w-8 h-8 text-emerald-600" />,
      features: [t('services.facades'), t('services.kitchens'), t('services.lighting'), t('services.landscape')]
    },
    {
      title: t('services.permitsTitle'),
      desc: t('services.permitsDesc'),
      icon: <FileCheck className="w-8 h-8 text-emerald-600" />,
      features: [t('services.municipal'), t('services.noc'), t('services.legal'), t('services.sanctioning')]
    },
    {
      title: t('services.loansTitle'),
      desc: t('services.loansDesc'),
      icon: <Banknote className="w-8 h-8 text-emerald-600" />,
      features: [t('services.bankCoord'), t('services.docAssist'), t('services.fastProcessing'), t('services.lowInterest')]
    },
    {
      title: t('services.surveyingTitle'),
      desc: t('services.surveyingDesc'),
      icon: <Compass className="w-8 h-8 text-emerald-600" />,
      features: [t('services.topoSurvey'), t('services.boundary'), t('services.digitalMeasure'), t('services.leveling')]
    },
    {
      title: t('services.estimationTitle'),
      desc: t('services.estimationDesc'),
      icon: <Calculator className="w-8 h-8 text-emerald-600" />,
      features: [t('services.boq'), t('services.materialList'), t('services.laborCosting'), t('services.budgetOpt')]
    },
    {
      title: t('services.tenderTitle'),
      desc: t('services.tenderDesc'),
      icon: <Briefcase className="w-8 h-8 text-emerald-600" />,
      features: [t('services.roadConst'), t('services.publicBuild'), t('services.bridgeWorks'), t('services.contractMgmt')]
    },
    {
      title: t('services.materialTitle'),
      desc: t('services.materialDesc'),
      icon: <Truck className="w-8 h-8 text-emerald-600" />,
      features: [t('services.cementSteel'), t('services.bricksSand'), t('services.electrical'), t('services.plumbing')]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover brightness-50" 
            alt="Services Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            {t('hero.servicesTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto font-light"
          >
            {t('hero.servicesSubtitle')}
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((s, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-2xl transition-all group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 group-hover:text-emerald-600 transition-colors">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f, j) => (
                    <li key={j} className="flex items-center text-xs text-gray-500">
                      <ChevronRight className="w-3 h-3 text-emerald-500 mr-2" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">{t('common.askSomething')}</h2>
          <Link to="/contact" className="inline-block bg-white text-emerald-600 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105">
            {t('hero.cta')}
          </Link>
        </div>
      </section>
    </div>
  );
};

const Contact = () => {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const API_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
  const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const branches = [
    {
      name: t('common.headOffice'),
      owner: "Er. Abhishek Raj",
      address: t('footer.addressDetail'),
      phone: "9570788317",
      email: "biharassociatesofconstruction@gmail.com"
    },
    {
      name: "Champaran Sub Branch",
      owner: "Er. Ritesh Kumar Thakur",
      address: "Champaran, Bihar",
      phone: "8969374507",
      email: "riteshsct47@gmail.com"
    },
    {
      name: "Gaya Sub Branch",
      owner: "Er. Abhishek raj",
      address: "Delha near Mirzagalim College, Gaya, Bihar",
      phone: "9570788317",
      email: "abhishekraj755@gmail.com"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523966211575-eb4a01e7dd51?auto=format&fit=crop&w=1920&q=80" 
            className="w-full h-full object-cover brightness-50" 
            alt="Contact Hero"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-4"
          >
            {t('hero.contactTitle')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-3xl mx-auto font-light"
          >
            {t('hero.contactSubtitle')}
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">{t('hero.contactTitle')}</h1>
            <p className="text-gray-600 mb-12">{t('hero.contactSubtitle')}</p>
            
            <div className="space-y-12">
              {branches.map((branch, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-emerald-600 font-bold text-sm uppercase tracking-widest mb-4">{branch.name}</h3>
                  <p className="font-bold text-gray-900 mb-4">{branch.owner}</p>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.address}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.phone}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                      <p className="text-gray-500 text-sm">{branch.email}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
              {sent ? (
                <div className="text-center py-20">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('common.success')}</h2>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('common.name')}</label>
                      <input type="text" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('common.email')}</label>
                      <input type="email" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('common.subject')}</label>
                    <input type="text" className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-emerald-500" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('common.message')}</label>
                    <textarea className="w-full bg-gray-50 border-none rounded-xl px-4 py-3 text-sm h-32 focus:ring-2 focus:ring-emerald-500" required />
                  </div>
                  <button type="submit" className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all transform hover:scale-[1.02] active:scale-95">
                    {t('common.send')}
                  </button>
                </form>
              )}
            </div>

            {/* Map Section */}
            <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 h-[400px] overflow-hidden">
              {hasValidKey ? (
                <APIProvider apiKey={API_KEY} version="weekly">
                  <Map
                    defaultCenter={{ lat: 24.6963, lng: 85.0035 }}
                    defaultZoom={16}
                    mapId="DEMO_MAP_ID"
                    {...({ internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'] } as any)}
                    style={{ width: '100%', height: '100%' }}
                  >
                    <AdvancedMarker position={{ lat: 24.6963, lng: 85.0035 }}>
                      <Pin background="#10b981" glyphColor="#fff" borderColor="#065f46" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-gray-50 rounded-2xl">
                  <MapPin className="w-12 h-12 text-gray-300 mb-4" />
                  <h3 className="font-bold text-gray-900 mb-2">{t('common.mapsKeyRequired')}</h3>
                  <p className="text-xs text-gray-500 max-w-xs">
                    {t('common.mapsKeyInstruction')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        // Check admin role
        const userDoc = await getDoc(doc(db, 'users', u.uid));
        if (userDoc.exists()) {
          setIsAdmin(userDoc.data().role === 'admin' || u.email === 'kumarangad91289@gmail.com');
        } else if (u.email === 'kumarangad91289@gmail.com') {
          setIsAdmin(true);
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center bg-white"><Loader2 className="w-10 h-10 animate-spin text-emerald-600" /></div>;

  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar user={user} isAdmin={isAdmin} />
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin isAdmin={isAdmin} />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
          </Routes>
        </main>

        <Footer />
        <Chatbot />
      </div>
    </Router>
  );
}
