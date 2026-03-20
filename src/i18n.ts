import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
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
        contactSubtitle: 'Have a project in mind? Let\'s build it together.'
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
        addressDetail: 'Near mahamaya Hotel & place, Bakrour, Bodhgaya, Bihar-824231'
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
        housePlanningDesc: 'Detailed architectural blueprints and 3D visualizations to help you see your dream home before it\'s built.',
        permitsTitle: 'Permits & Approvals',
        permitsDesc: 'Hassle-free handling of all government permits and building approvals required for construction.',
        loansTitle: 'Loan Facilities',
        loansDesc: 'Assistance in securing home construction loans with flexible EMI options and low interest rates.',
        surveyingTitle: 'Land Surveying',
        surveyingDesc: 'Professional land measurement and surveying services using advanced digital equipment.',
        estimationTitle: 'Estimation & Costing',
        estimationDesc: 'Accurate cost projections and material estimations to keep your project within budget.',
        tenderTitle: 'Govt. Tender Works',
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
        storyP1: 'Founded in 2015, URD Infratech (formerly known as Bihar Associates of Construction) has emerged as a leading infrastructure and construction services company in India. We specialize in providing modern, digital-first solutions for residential, commercial, and industrial projects.',
        storyP2: 'Our journey began with a simple vision: to transform the landscape of Bihar by delivering world-class engineering and architectural services. Over the years, we have expanded our footprint across Gaya, Bodhgaya, West Champaran, and Patna, working on projects that define the modern skyline of our state.',
        storyP3: 'From drafting and structural design to government approvals and project management, we offer a comprehensive suite of services that ensure a hassle-free experience for our clients.',
        yearsExcellence: 'Years of Excellence',
        missionTitle: 'Our Mission',
        missionDesc: 'To be the first choice of every individual who dreams of building their own space. We aim to provide high-quality materials, expert architectural designs, and seamless construction services that fit within budget while exceeding expectations.',
        visionTitle: 'Our Vision',
        visionDesc: 'To be India\'s most customer-centric construction platform. We envision a world where anyone planning to build their dream home has easy access to the best architects, engineers, and resources at their fingertips.',
        coreValues: 'Our Core Values',
        principlesTitle: 'The Principles That Drive Us',
        integrityTitle: 'Integrity',
        integrityDesc: 'We conduct our business with the highest standards of ethics and transparency.',
        innovationTitle: 'Innovation',
        innovationDesc: 'We embrace modern technology and digital services to deliver cutting-edge infrastructure.',
        excellenceTitle: 'Excellence',
        excellenceDesc: 'We strive for perfection in every project, from residential to industrial segments.',
        sustainabilityTitle: 'Sustainability',
        sustainabilityDesc: 'We are committed to fulfilling our environmental and social responsibilities.',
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
        whatsappMessage: 'Hello URD Infratech, I am interested in your services. Can we discuss a project?',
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
        byAdmin: 'By Admin',
        headOffice: 'Head Office',
        interestedSimilar: 'Interested in a similar project?',
        mapsKeyRequired: 'Google Maps API Key Required',
        mapsKeyInstruction: 'Please add your GOOGLE_MAPS_PLATFORM_KEY in Settings → Secrets to enable the map view.'
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: 'होम',
        about: 'हमारे बारे में',
        services: 'सेवाएं',
        projects: 'प्रोजेक्ट्स',
        blog: 'ब्लॉग',
        contact: 'संपर्क',
        admin: 'एडमिन'
      },
      hero: {
        title: 'सटीकता के साथ आपके सपनों का निर्माण',
        subtitle: 'URD इंफ्राटेक: निर्माण और वास्तुकला में उत्कृष्टता',
        cta: 'मुफ्त कोट प्राप्त करें',
        viewProjects: 'प्रोजेक्ट्स देखें',
        servicesTitle: 'हमारी विशेषज्ञता',
        servicesSubtitle: 'आपकी सभी बुनियादी ढांचे की जरूरतों के लिए व्यापक समाधान',
        projectsTitle: 'हमारे प्रोजेक्ट्स',
        projectsSubtitle: 'गुणवत्ता और नवाचार के प्रति हमारी प्रतिबद्धता का प्रदर्शन',
        blogTitle: 'नवीनतम जानकारी',
        blogSubtitle: 'निर्माण और डिजाइन के नवीनतम रुझानों के साथ अपडेट रहें',
        aboutTitle: 'हमारे बारे में',
        aboutSubtitle: 'गुणवत्ता और विश्वास के साथ बिहार के भविष्य का निर्माण',
        contactTitle: 'संपर्क करें',
        contactSubtitle: 'कोई प्रोजेक्ट मन में है? आइए इसे मिलकर बनाते हैं।'
      },
      footer: {
        quickLinks: 'त्वरित लिंक',
        services: 'सेवाएं',
        contact: 'संपर्क',
        privacy: 'गोपनीयता नीति',
        terms: 'सेवा की शर्तें',
        rights: 'सर्वाधिकार सुरक्षित।',
        aboutDesc: 'बिहार में अग्रणी निर्माण और वास्तुकला फर्म, उच्च गुणवत्ता वाले आवासीय और व्यावसायिक स्थान बनाने के लिए समर्पित।',
        architecture: 'आर्किटेक्चर डिजाइन',
        residential: 'आवासीय निर्माण',
        commercial: 'व्यावसायिक प्रोजेक्ट्स',
        interior: 'इंटीरियर डिजाइन',
        addressDetail: 'महामाया होटल और प्लेस के पास, बकरौर, बोधगया, बिहार-824231'
      },
      stats: {
        projectsCompleted: 'प्रोजेक्ट्स पूरे हुए',
        happyClients: 'खुश ग्राहक',
        yearsExperience: 'वर्षों का अनुभव',
        teamMembers: 'टीम के सदस्य'
      },
      services: {
        architectureTitle: 'आर्किटेक्चर',
        architectureDesc: 'आपकी आवश्यकताओं के अनुरूप आधुनिक और कार्यात्मक डिजाइन।',
        constructionTitle: 'निर्माण',
        constructionDesc: 'प्रीमियम सामग्री के साथ उच्च गुणवत्ता वाली निर्माण सेवाएं।',
        interiorTitle: 'इंटीरियर डिजाइन',
        interiorDesc: 'शानदार इंटीरियर जो आपकी व्यक्तिगत शैली को दर्शाते हैं।',
        housePlanningTitle: '2D और 3D हाउस प्लानिंग',
        housePlanningDesc: 'विस्तृत वास्तुशिल्प ब्लूप्रिंट और 3D विज़ुअलाइज़ेशन आपके सपनों के घर को बनने से पहले देखने में मदद करने के लिए।',
        permitsTitle: 'परमिट और अनुमोदन',
        permitsDesc: 'निर्माण के लिए आवश्यक सभी सरकारी परमिट और भवन अनुमोदन का परेशानी मुक्त प्रबंधन।',
        loansTitle: 'ऋण सुविधाएं',
        loansDesc: 'लचीले ईएमआई विकल्पों और कम ब्याज दरों के साथ गृह निर्माण ऋण प्राप्त करने में सहायता।',
        surveyingTitle: 'भूमि सर्वेक्षण',
        surveyingDesc: 'उन्नत डिजिटल उपकरणों का उपयोग करके पेशेवर भूमि माप और सर्वेक्षण सेवाएं।',
        estimationTitle: 'अनुमान और लागत',
        estimationDesc: 'आपके प्रोजेक्ट को बजट के भीतर रखने के लिए सटीक लागत अनुमान और सामग्री अनुमान।',
        tenderTitle: 'सरकारी निविदा कार्य',
        tenderDesc: 'सरकारी बुनियादी ढांचा परियोजनाओं और निविदा आधारित निर्माण को निष्पादित करने में विशेषज्ञता।',
        materialTitle: 'सामग्री आपूर्ति',
        materialDesc: 'प्रतिस्पर्धी थोक मूल्यों पर उच्च गुणवत्ता वाली निर्माण सामग्री की विश्वसनीय आपूर्ति।',
        floorPlans: 'फ्लोर प्लान',
        structuralDesign: 'स्ट्रक्चरल डिजाइन',
        walkthroughs: '3D वॉकथ्रू',
        vastu: 'वास्तु अनुपालन',
        facades: 'आधुनिक अग्रभाग',
        kitchens: 'मॉड्यूलर किचन',
        lighting: 'लाइटिंग डिजाइन',
        landscape: 'लैंडस्केप प्लानिंग',
        municipal: 'नगरपालिका अनुमोदन',
        noc: 'NOC प्रमाण पत्र',
        legal: 'कानूनी दस्तावेज',
        sanctioning: 'मानचित्र मंजूरी',
        bankCoord: 'बैंक समन्वय',
        docAssist: 'दस्तावेज सहायता',
        fastProcessing: 'तेजी से प्रसंस्करण',
        lowInterest: 'कम ब्याज दरें',
        topoSurvey: 'स्थलाकृतिक सर्वेक्षण',
        boundary: 'सीमा मानचित्रण',
        digitalMeasure: 'डिजिटल माप',
        leveling: 'लेवलिंग',
        boq: 'विस्तृत BOQ',
        materialList: 'सामग्री सूची',
        laborCosting: 'श्रम लागत',
        budgetOpt: 'बजट अनुकूलन',
        roadConst: 'सड़क निर्माण',
        publicBuild: 'सार्वजनिक भवन',
        bridgeWorks: 'पुल कार्य',
        contractMgmt: 'अनुबंध प्रबंधन',
        cementSteel: 'सीमेंट और स्टील',
        bricksSand: 'ईंटें और रेत',
        electrical: 'इलेक्ट्रिकल आइटम',
        plumbing: 'प्लंबिंग आपूर्ति'
      },
      about: {
        ourStory: 'हमारी कहानी',
        legacyTitle: 'गुणवत्ता और विश्वास की विरासत',
        storyP1: '2015 में स्थापित, URD इंफ्राटेक (जिसे पहले बिहार एसोसिएट्स ऑफ कंस्ट्रक्शन के नाम से जाना जाता था) भारत में एक अग्रणी बुनियादी ढांचा और निर्माण सेवा कंपनी के रूप में उभरी है। हम आवासीय, व्यावसायिक और औद्योगिक परियोजनाओं के लिए आधुनिक, डिजिटल-प्रथम समाधान प्रदान करने में विशेषज्ञ हैं।',
        storyP2: 'हमारी यात्रा एक सरल दृष्टिकोण के साथ शुरू हुई: विश्व स्तरीय इंजीनियरिंग और वास्तुशिल्प सेवाएं प्रदान करके बिहार के परिदृश्य को बदलना। पिछले कुछ वर्षों में, हमने गया, बोधगया, पश्चिम चंपारण और पटना में अपनी उपस्थिति का विस्तार किया है।',
        storyP3: 'ड्राफ्टिंग और स्ट्रक्चरल डिजाइन से लेकर सरकारी अनुमोदन और प्रोजेक्ट मैनेजमेंट तक, हम सेवाओं का एक व्यापक सूट प्रदान करते हैं जो हमारे ग्राहकों के लिए परेशानी मुक्त अनुभव सुनिश्चित करता है।',
        yearsExcellence: 'उत्कृष्टता के वर्ष',
        missionTitle: 'हमारा मिशन',
        missionDesc: 'अपना स्थान बनाने का सपना देखने वाले हर व्यक्ति की पहली पसंद बनना। हमारा लक्ष्य बजट के भीतर उच्च गुणवत्ता वाली सामग्री, विशेषज्ञ वास्तुशिल्प डिजाइन और निर्बाध निर्माण सेवाएं प्रदान करना है।',
        visionTitle: 'हमारा विजन',
        visionDesc: 'भारत का सबसे ग्राहक-केंद्रित निर्माण मंच बनना। हम एक ऐसी दुनिया की कल्पना करते हैं जहाँ अपना सपनों का घर बनाने की योजना बनाने वाले किसी भी व्यक्ति के पास सर्वोत्तम आर्किटेक्ट्स, इंजीनियरों और संसाधनों तक आसान पहुँच हो।',
        coreValues: 'हमारे मुख्य मूल्य',
        principlesTitle: 'सिद्धांत जो हमें प्रेरित करते हैं',
        integrityTitle: 'ईमानदारी',
        integrityDesc: 'हम अपने व्यवसाय को नैतिकता और पारदर्शिता के उच्चतम मानकों के साथ संचालित करते हैं।',
        innovationTitle: 'नवाचार',
        innovationDesc: 'हम अत्याधुनिक बुनियादी ढांचा प्रदान करने के लिए आधुनिक तकनीक और डिजिटल सेवाओं को अपनाते हैं।',
        excellenceTitle: 'उत्कृष्टता',
        excellenceDesc: 'हम आवासीय से लेकर औद्योगिक क्षेत्रों तक हर प्रोजेक्ट में पूर्णता के लिए प्रयास करते हैं।',
        sustainabilityTitle: 'स्थिरता',
        sustainabilityDesc: 'हम अपनी पर्यावरणीय और सामाजिक जिम्मेदारियों को पूरा करने के लिए प्रतिबद्ध हैं।',
        ourTeam: 'हमारी टीम',
        meetExperts: 'अपने सपनों के पीछे के विशेषज्ञों से मिलें',
        ceoRole: 'संस्थापक और सीईओ',
        pmRole: 'प्रोजेक्ट मैनेजर',
        archRole: 'मुख्य वास्तुकार'
      },
      common: {
        learnMore: 'अधिक जानें',
        readMore: 'और पढ़ें',
        loading: 'लोड हो रहा है...',
        send: 'संदेश भेजें',
        name: 'पूरा नाम',
        email: 'ईमेल पता',
        phone: 'फोन नंबर',
        message: 'आपका संदेश',
        success: 'संदेश सफलतापूर्वक भेजा गया!',
        subject: 'विषय',
        whatsappChat: 'व्हाट्सएप चैट',
        emailUs: 'हमें ईमेल करें',
        askSomething: 'कुछ पूछें...',
        whatsappMessage: 'नमस्ते URD इंफ्राटेक, मुझे आपकी सेवाओं में रुचि है। क्या हम किसी प्रोजेक्ट पर चर्चा कर सकते हैं?',
        signIn: 'साइन इन',
        logout: 'लॉगआउट',
        adminDashboard: 'एडमिन डैशबोर्ड',
        projects: 'प्रोजेक्ट्स',
        blogs: 'ब्लॉग',
        addProject: 'नया प्रोजेक्ट जोड़ें',
        addBlog: 'नया ब्लॉग जोड़ें',
        publishProject: 'प्रोजेक्ट प्रकाशित करें',
        publishBlog: 'ब्लॉग प्रकाशित करें',
        discussProject: 'अपने प्रोजेक्ट पर चर्चा करें',
        viewDetails: 'प्रोजेक्ट विवरण देखें',
        ongoing: 'जारी है',
        completed: 'पूरा हुआ',
        all: 'सभी',
        minRead: 'मिनट का पाठ',
        areYouSure: 'क्या आप सुनिश्चित हैं?',
        projectTitle: 'प्रोजेक्ट शीर्षक',
        description: 'विवरण',
        location: 'स्थान',
        imageUrls: 'छवि URL (अल्पविराम से अलग)',
        blogTitle: 'ब्लॉग शीर्षक',
        contentMarkdown: 'सामग्री (मार्डाउन समर्थित)',
        coverImageUrl: 'कवर इमेज URL',
        postNotFound: 'पोस्ट नहीं मिली',
        byAdmin: 'एडमिन द्वारा',
        headOffice: 'मुख्य कार्यालय',
        interestedSimilar: 'क्या आप इसी तरह के प्रोजेक्ट में रुचि रखते हैं?',
        mapsKeyRequired: 'गूगल मैप्स API कुंजी आवश्यक है',
        mapsKeyInstruction: 'मैप देखने के लिए कृपया सेटिंग्स → सीक्रेट्स में GOOGLE_MAPS_PLATFORM_KEY जोड़ें।'
      }
    }
  }
};
�े साथ शुरू हुई: विश्व स्तरीय इंजीनियरिंग और वास्तुशिल्प सेवाएं प्रदान करके बिहार के परिदृश्य को बदलना। पिछले कुछ वर्षों में, हमने गया, बोधगया, पश्चिम चंपारण और पटना में अपनी उपस्थिति का विस्तार किया है।',
        storyP3: 'ड्राफ्टिंग और स्ट्रक्चरल डिजाइन से लेकर सरकारी अनुमोदन और प्रोजेक्ट मैनेजमेंट तक, हम सेवाओं का एक व्यापक सूट प्रदान करते हैं जो हमारे ग्राहकों के लिए परेशानी मुक्त अनुभव सुनिश्चित करता है।',
        yearsExcellence: 'उत्कृष्टता के वर्ष',
        missionTitle: 'हमारा मिशन',
        missionDesc: 'अपना स्थान बनाने का सपना देखने वाले हर व्यक्ति की पहली पसंद बनना। हमारा लक्ष्य बजट के भीतर उच्च गुणवत्ता वाली सामग्री, विशेषज्ञ वास्तुशिल्प डिजाइन और निर्बाध निर्माण सेवाएं प्रदान करना है।',
        visionTitle: 'हमारा विजन',
        visionDesc: 'भारत का सबसे ग्राहक-केंद्रित निर्माण मंच बनना। हम एक ऐसी दुनिया की कल्पना करते हैं जहाँ अपना सपनों का घर बनाने की योजना बनाने वाले किसी भी व्यक्ति के पास सर्वोत्तम आर्किटेक्ट्स, इंजीनियरों और संसाधनों तक आसान पहुँच हो।',
        coreValues: 'हमारे मुख्य मूल्य',
        principlesTitle: 'सिद्धांत जो हमें प्रेरित करते हैं',
        integrityTitle: 'ईमानदारी',
        integrityDesc: 'हम अपने व्यवसाय को नैतिकता और पारदर्शिता के उच्चतम मानकों के साथ संचालित करते हैं।',
        innovationTitle: 'नवाचार',
        innovationDesc: 'हम अत्याधुनिक बुनियादी ढांचा प्रदान करने के लिए आधुनिक तकनीक और डिजिटल सेवाओं को अपनाते हैं।',
        excellenceTitle: 'उत्कृष्टता',
        excellenceDesc: 'हम आवासीय से लेकर औद्योगिक क्षेत्रों तक हर प्रोजेक्ट में पूर्णता के लिए प्रयास करते हैं।',
        sustainabilityTitle: 'स्थिरता',
        sustainabilityDesc: 'हम अपनी पर्यावरणीय और सामाजिक जिम्मेदारियों को पूरा करने के लिए प्रतिबद्ध हैं।',
        ourTeam: 'हमारी टीम',
        meetExperts: 'अपने सपनों के पीछे के विशेषज्ञों से मिलें'
      },
      common: {
        learnMore: 'अधिक जानें',
        readMore: 'और पढ़ें',
        loading: 'लोड हो रहा है...',
        send: 'संदेश भेजें',
        name: 'पूरा नाम',
        email: 'ईमेल पता',
        phone: 'फोन नंबर',
        message: 'आपका संदेश',
        success: 'संदेश सफलतापूर्वक भेजा गया!',
        subject: 'विषय',
        whatsappChat: 'व्हाट्सएप चैट',
        emailUs: 'हमें ईमेल करें',
        askSomething: 'कुछ पूछें...',
        signIn: 'साइन इन',
        logout: 'लॉगआउट',
        adminDashboard: 'एडमिन डैशबोर्ड',
        projects: 'प्रोजेक्ट्स',
        blogs: 'ब्लॉग',
        addProject: 'नया प्रोजेक्ट जोड़ें',
        addBlog: 'नया ब्लॉग जोड़ें',
        publishProject: 'प्रोजेक्ट प्रकाशित करें',
        publishBlog: 'ब्लॉग प्रकाशित करें',
        discussProject: 'अपने प्रोजेक्ट पर चर्चा करें',
        viewDetails: 'प्रोजेक्ट विवरण देखें',
        ongoing: 'जारी है',
        completed: 'पूरा हुआ',
        all: 'सभी',
        minRead: 'मिनट का पाठ',
        areYouSure: 'क्या आप सुनिश्चित हैं?',
        projectTitle: 'प्रोजेक्ट शीर्षक',
        description: 'विवरण',
        location: 'स्थान',
        imageUrls: 'छवि URL (अल्पविराम से अलग)',
        blogTitle: 'ब्लॉग शीर्षक',
        contentMarkdown: 'सामग्री (मार्डाउन समर्थित)',
        coverImageUrl: 'कवर इमेज URL',
        postNotFound: 'पोस्ट नहीं मिली',
        byAdmin: 'एडमिन द्वारा',
        headOffice: 'मुख्य कार्यालय',
        interestedSimilar: 'क्या आप इसी तरह के प्रोजेक्ट में रुचि रखते हैं?',
        mapsKeyRequired: 'गूगल मैप्स API कुंजी आवश्यक है',
        mapsKeyInstruction: 'मैप देखने के लिए कृपया सेटिंग्स → सीक्रेट्स में GOOGLE_MAPS_PLATFORM_KEY जोड़ें।'
      }
    }
  },
  bn: {
    translation: {
      nav: {
        home: 'হোম',
        about: 'আমাদের সম্পর্কে',
        services: 'পরিষেবা',
        projects: 'প্রকল্প',
        blog: 'ব্লগ',
        contact: 'যোগাযোগ',
        admin: 'অ্যাডমিন'
      },
      hero: {
        title: 'নির্ভুলতার সাথে আপনার স্বপ্নের নির্মাণ',
        subtitle: 'URD ইনফ্রাটেক: নির্মাণ এবং স্থাপত্যে শ্রেষ্ঠত্ব',
        cta: 'একটি উদ্ধৃতি পান'
      }
    }
  },
  mr: {
    translation: {
      nav: {
        home: 'होम',
        about: 'आमच्याबद्दल',
        services: 'सेवा',
        projects: 'प्रकल्प',
        blog: 'ब्लॉग',
        contact: 'संपर्क',
        admin: 'अ‍ॅडमिन'
      },
      hero: {
        title: 'अचूकतेसह तुमच्या स्वप्नांचे निर्माण',
        subtitle: 'URD इन्फ्राटेक: बांधकाम आणि वास्तुशिल्पातील उत्कृष्टता',
        cta: 'कोट मिळवा'
      }
    }
  },
  te: {
    translation: {
      nav: {
        home: 'హోమ్',
        about: 'మా గురించి',
        services: 'సేవలు',
        projects: 'ప్రాజెక్ట్‌లు',
        blog: 'బ్లాగ్',
        contact: 'సంప్రదించండి',
        admin: 'అడ్మిన్'
      },
      hero: {
        title: 'ఖచ్చితత్వంతో మీ కలల నిర్మాణం',
        subtitle: 'URD ఇన్‌ఫ్రాటెక్: నిర్మాణం మరియు వాస్తుశిల్పంలో శ్రేష్ఠత',
        cta: 'కోట్ పొందండి'
      }
    }
  },
  ta: {
    translation: {
      nav: {
        home: 'முகப்பு',
        about: 'எங்களைப் பற்றி',
        services: 'சேவைகள்',
        projects: 'திட்டங்கள்',
        blog: 'வலைப்பதிவு',
        contact: 'தொடர்பு',
        admin: 'நிர்வாகி'
      },
      hero: {
        title: 'துல்லியத்துடன் உங்கள் கனவுகளின் கட்டுமானம்',
        subtitle: 'URD இன்ப்ராடெக்: கட்டுமானம் மற்றும் கட்டிடக்கலையில் சிறந்து விளங்குதல்',
        cta: 'மேற்கோள் பெறவும்'
      }
    }
  },
  gu: {
    translation: {
      nav: {
        home: 'હોમ',
        about: 'અમારા વિશે',
        services: 'સેવાઓ',
        projects: 'પ્રોજેક્ટ્સ',
        blog: 'બ્લોગ',
        contact: 'સંપર્ક',
        admin: 'એડમિન'
      },
      hero: {
        title: 'ચોકસાઈ સાથે તમારા સપનાનું નિર્માણ',
        subtitle: 'URD ઇન્ફ્રાટેક: બાંધકામ અને આર્કિટેક્ચરમાં શ્રેષ્ઠતા',
        cta: 'કોટ મેળવો'
      }
    }
  },
  ur: {
    translation: {
      nav: {
        home: 'ہوم',
        about: 'ہمارے بارے میں',
        services: 'خدمات',
        projects: 'پروجیکٹس',
        blog: 'بلاگ',
        contact: 'رابطہ',
        admin: 'ایڈمن'
      },
      hero: {
        title: 'درستگی کے ساتھ آپ کے خوابوں کی تعمیر',
        subtitle: 'URD انفراٹیک: تعمیر اور فن تعمیر میں عمدگی',
        cta: 'کوٹ حاصل کریں'
      }
    }
  },
  kn: {
    translation: {
      nav: {
        home: 'ಹೋಮ್',
        about: 'ನಮ್ಮ ಬಗ್ಗೆ',
        services: 'ಸೇವೆಗಳು',
        projects: 'ಯोजनाಗಳು',
        blog: 'ಬ್ಲಾಗ್',
        contact: 'ಸಂಪರ್ಕ',
        admin: 'ಅಡ್ಮಿನ್'
      },
      hero: {
        title: 'ನಿಖರತೆಯೊಂದಿಗೆ ನಿಮ್ಮ ಕನಸುಗಳ ನಿರ್ಮಾಣ',
        subtitle: 'URD ಇನ್ಫ್ರಾಟೆಕ್: ನಿರ್ಮಾಣ ಮತ್ತು ವಾಸ್ತುಶಿಲ್ಪದಲ್ಲಿ ಶ್ರೇಷ્ఠತೆ',
        cta: 'ಕೋಟ್ ಪಡೆಯಿರಿ'
      }
    }
  },
  or: {
    translation: {
      nav: {
        home: 'ହୋମ୍',
        about: 'ଆମ ବିଷୟରେ',
        services: 'ସେବା',
        projects: 'ପ୍ରକଳ୍ପ',
        blog: 'ବ୍ଲଗ୍',
        contact: 'ଯୋଗାଯୋଗ',
        admin: 'ଆଡମିନ୍'
      },
      hero: {
        title: 'ସଠିକତା ସହିତ ଆପଣଙ୍କ ସ୍ୱପ୍ନର ନିର୍ମାଣ',
        subtitle: 'URD ଇନଫ୍ରାଟେକ୍: ନିର୍ମାଣ ଏବଂ ସ୍ଥାପତ୍ୟରେ ଶ୍ରେଷ୍ଠତା',
        cta: 'କୋଟ୍ ପାଆନ୍ତୁ'
      }
    }
  },
  ml: {
    translation: {
      nav: {
        home: 'ഹോം',
        about: 'ഞങ്ങളെക്കുറിച്ച്',
        services: 'സേവനങ്ങൾ',
        projects: 'പ്രോജക്റ്റുകൾ',
        blog: 'ബ്ലോഗ്',
        contact: 'ബന്ധപ്പെടുക',
        admin: 'അഡ്മിൻ'
      },
      hero: {
        title: 'കൃത്യതയോടെ നിങ്ങളുടെ സ്വപ്നങ്ങളുടെ നിർമ്മാണം',
        subtitle: 'URD ഇൻഫ്രാടെക്: നിർമ്മാണത്തിലും വാസ്തുവിദ്യയിലും മികവ്',
        cta: 'ക്വോട്ട് നേടുക'
      }
    }
  },
  pa: {
    translation: {
      nav: {
        home: 'ਹੋਮ',
        about: 'ਸਾਡੇ ਬਾਰੇ',
        services: 'ਸੇਵਾਵਾਂ',
        projects: 'ਪ੍ਰੋਜੈਕਟ',
        blog: 'ਬਲੌਗ',
        contact: 'ਸੰਪਰਕ',
        admin: 'ਐਡਮਿਨ'
      },
      hero: {
        title: 'ਸ਼ੁੱਧਤਾ ਨਾਲ ਤੁਹਾਡੇ ਸੁਪਨਿਆਂ ਦਾ ਨਿਰਮਾણ',
        subtitle: 'URD ਇਨਫਰਾਟੇਕ: ਨਿਰਮਾਣ ਅਤੇ ਆਰਕੀਟੈਕਚਰ ਵਿੱਚ ਉੱਤਮਤਾ',
        cta: 'ਕੋਟ ਪ੍ਰਾਪਤ ਕਰੋ'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
