export interface Domain {
  domainName: string
  description: string
  keywords: string[]
  personalityTraits: string[]
  relatedInterests: string[]
  relatedSkills: string[]
  suitableCareers: {
    title: string
    description: string
    requiredSkills: string[]
    salaryRange: string
    growthLevel: 'Very High' | 'High' | 'Medium' | 'Low'
  }[]
  futureScope: string
  salaryRange: string
  growthLevel: 'Very High' | 'High' | 'Medium' | 'Low'
}

export const domains: Domain[] = [
  {
    domainName: "Engineering & Technology",
    description: "Design, develop, and maintain technological solutions and systems",
    keywords: ["engineering", "technology", "programming", "software", "hardware", "innovation", "coding", "technical"],
    personalityTraits: ["analytical", "logical", "problem-solver", "detail-oriented", "innovative", "technical"],
    relatedInterests: ["programming", "technology", "engineering", "ai", "robotics", "software", "hardware", "innovation"],
    relatedSkills: ["Programming", "Problem Solving", "System Design", "Mathematics", "Critical Thinking", "Technical Writing"],
    suitableCareers: [
      {
        title: "Software Engineer",
        description: "Design and develop software applications and systems",
        requiredSkills: ["Programming", "System Design", "Problem Solving", "Algorithms"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "Very High"
      },
      {
        title: "AI Engineer",
        description: "Develop artificial intelligence and machine learning systems",
        requiredSkills: ["Machine Learning", "Python", "Deep Learning", "Data Science", "Neural Networks"],
        salaryRange: "₹12-35 LPA",
        growthLevel: "Very High"
      },
      {
        title: "Cybersecurity Engineer",
        description: "Protect digital systems and networks from security threats",
        requiredSkills: ["Network Security", "Cryptography", "Risk Assessment", "Penetration Testing"],
        salaryRange: "₹10-30 LPA",
        growthLevel: "Very High"
      },
      {
        title: "Cloud Engineer",
        description: "Design and manage cloud infrastructure and services",
        requiredSkills: ["Cloud Computing", "DevOps", "Infrastructure", "AWS/Azure/GCP"],
        salaryRange: "₹10-28 LPA",
        growthLevel: "Very High"
      },
      {
        title: "Full Stack Developer",
        description: "Develop both frontend and backend web applications",
        requiredSkills: ["Web Development", "Database Management", "API Design", "Frontend/Backend"],
        salaryRange: "₹8-22 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Rapidly growing with AI, IoT, quantum computing, and emerging technologies",
    salaryRange: "₹8-35 LPA",
    growthLevel: "Very High"
  },
  {
    domainName: "Medical & Healthcare",
    description: "Diagnose, treat, and care for patients' health and well-being",
    keywords: ["medical", "healthcare", "medicine", "biology", "patient", "diagnosis", "treatment", "wellness"],
    personalityTraits: ["empathetic", "caring", "detail-oriented", "patient", "service-oriented", "analytical"],
    relatedInterests: ["biology", "medicine", "healthcare", "anatomy", "physiology", "patient care", "medical research"],
    relatedSkills: ["Medical Knowledge", "Patient Care", "Diagnostic Skills", "Communication", "Critical Thinking"],
    suitableCareers: [
      {
        title: "Doctor (MBBS)",
        description: "Diagnose and treat illnesses and injuries",
        requiredSkills: ["Medical Diagnosis", "Patient Care", "Medical Knowledge", "Communication"],
        salaryRange: "₹10-50 LPA",
        growthLevel: "High"
      },
      {
        title: "Physiotherapist",
        description: "Help patients recover from injuries and improve mobility",
        requiredSkills: ["Physical Therapy", "Patient Assessment", "Exercise Science", "Rehabilitation"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "High"
      },
      {
        title: "Pharmacist",
        description: "Dispense medications and provide pharmaceutical advice",
        requiredSkills: ["Pharmaceutical Knowledge", "Patient Counseling", "Drug Interactions", "Healthcare"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Healthcare Administrator",
        description: "Manage healthcare facilities and medical services",
        requiredSkills: ["Healthcare Management", "Administration", "Leadership", "Healthcare Systems"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Medical Laboratory Technician",
        description: "Conduct medical tests and analyze samples",
        requiredSkills: ["Laboratory Techniques", "Medical Testing", "Quality Control", "Analysis"],
        salaryRange: "₹4-12 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Growing with aging population, telemedicine, and advanced treatments",
    salaryRange: "₹4-50 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Agriculture & Environmental Science",
    description: "Study and manage agricultural systems, environment, and natural resources",
    keywords: ["agriculture", "environment", "farming", "ecology", "sustainability", "conservation", "natural resources"],
    personalityTraits: ["nature-loving", "patient", "analytical", "sustainability-focused", "practical", "research-oriented"],
    relatedInterests: ["farming", "environment", "agriculture science", "ecology", "sustainability", "conservation", "soil science"],
    relatedSkills: ["Agricultural Science", "Environmental Analysis", "Sustainability", "Research Methods"],
    suitableCareers: [
      {
        title: "Agricultural Scientist",
        description: "Research and improve farming methods and crop yields",
        requiredSkills: ["Agricultural Research", "Crop Science", "Soil Analysis", "Data Analysis"],
        salaryRange: "₹6-18 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Environmental Engineer",
        description: "Design solutions for environmental protection and sustainability",
        requiredSkills: ["Environmental Science", "Engineering", "Sustainability", "Pollution Control"],
        salaryRange: "₹8-22 LPA",
        growthLevel: "High"
      },
      {
        title: "Agricultural Officer",
        description: "Promote and implement agricultural development programs",
        requiredSkills: ["Agricultural Extension", "Policy Implementation", "Farmer Training"],
        salaryRange: "₹6-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Environmental Consultant",
        description: "Advise organizations on environmental compliance and sustainability",
        requiredSkills: ["Environmental Assessment", "Regulatory Knowledge", "Sustainability Planning"],
        salaryRange: "₹8-20 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Critical for food security, climate action, and sustainable development",
    salaryRange: "₹6-22 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Business & Management",
    description: "Lead, manage, and grow organizations and business ventures",
    keywords: ["business", "management", "leadership", "strategy", "entrepreneurship", "finance", "marketing"],
    personalityTraits: ["leader", "strategic", "ambitious", "organized", "communicative", "business-oriented"],
    relatedInterests: ["business", "management", "entrepreneurship", "finance", "marketing", "strategy", "leadership"],
    relatedSkills: ["Business Strategy", "Leadership", "Financial Analysis", "Marketing", "Communication"],
    suitableCareers: [
      {
        title: "Business Manager",
        description: "Oversee business operations and team performance",
        requiredSkills: ["Management", "Leadership", "Strategic Planning", "Team Building"],
        salaryRange: "₹10-35 LPA",
        growthLevel: "High"
      },
      {
        title: "Marketing Manager",
        description: "Develop and execute marketing strategies and campaigns",
        requiredSkills: ["Marketing Strategy", "Brand Management", "Digital Marketing", "Analytics"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Financial Analyst",
        description: "Analyze financial data and provide investment insights",
        requiredSkills: ["Financial Analysis", "Investment Knowledge", "Risk Assessment", "Data Analysis"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "High"
      },
      {
        title: "Operations Manager",
        description: "Optimize business processes and operational efficiency",
        requiredSkills: ["Operations Management", "Process Optimization", "Quality Control", "Logistics"],
        salaryRange: "₹12-28 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Essential for economic growth, innovation, and global business",
    salaryRange: "₹8-35 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Design & Creative Arts",
    description: "Create visual, digital, and artistic content and experiences",
    keywords: ["design", "creative", "art", "visual", "ui", "ux", "animation", "multimedia"],
    personalityTraits: ["creative", "innovative", "artistic", "detail-oriented", "visual-thinker", "expressive"],
    relatedInterests: ["design", "art", "animation", "ui/ux", "visual content", "multimedia", "creative"],
    relatedSkills: ["Design Principles", "Creative Software", "Visual Communication", "Artistic Skills"],
    suitableCareers: [
      {
        title: "UI/UX Designer",
        description: "Design user interfaces and experiences for digital products",
        requiredSkills: ["UI Design", "UX Research", "Prototyping", "Design Software"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "High"
      },
      {
        title: "Graphic Designer",
        description: "Create visual concepts and designs for various media",
        requiredSkills: ["Graphic Design", "Adobe Creative Suite", "Visual Communication", "Branding"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Animator",
        description: "Create animated content for films, games, and media",
        requiredSkills: ["Animation", "Storytelling", "Digital Art", "Creative Software"],
        salaryRange: "₹5-18 LPA",
        growthLevel: "High"
      },
      {
        title: "Product Designer",
        description: "Design and develop user-centric products and services",
        requiredSkills: ["Product Design", "User Research", "Prototyping", "Design Thinking"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Expanding with digital media, AR/VR, and creative technology",
    salaryRange: "₹4-25 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Law & Public Administration",
    description: "Uphold justice, create laws, and serve public governance",
    keywords: ["law", "legal", "administration", "governance", "justice", "policy", "public service"],
    personalityTraits: ["analytical", "ethical", "detail-oriented", "logical", "service-oriented", "principled"],
    relatedInterests: ["law", "legal studies", "public administration", "governance", "policy", "justice"],
    relatedSkills: ["Legal Research", "Critical Analysis", "Public Policy", "Ethical Reasoning"],
    suitableCareers: [
      {
        title: "Lawyer",
        description: "Represent clients and provide legal advice and representation",
        requiredSkills: ["Legal Knowledge", "Argumentation", "Legal Research", "Client Counseling"],
        salaryRange: "₹8-50 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Civil Servant (IAS/IPS)",
        description: "Serve in government administration and policy implementation",
        requiredSkills: ["Public Administration", "Policy Knowledge", "Leadership", "Governance"],
        salaryRange: "₹12-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Legal Advisor",
        description: "Provide legal counsel to organizations and individuals",
        requiredSkills: ["Legal Analysis", "Compliance", "Risk Assessment", "Legal Drafting"],
        salaryRange: "₹10-30 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Stable with opportunities in corporate law, public service, and international law",
    salaryRange: "₹8-50 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Education & Teaching",
    description: "Educate, mentor, and facilitate learning and development",
    keywords: ["education", "teaching", "learning", "academic", "training", "curriculum", "pedagogy"],
    personalityTraits: ["empathetic", "patient", "communicative", "knowledgeable", "supportive", "inspiring"],
    relatedInterests: ["education", "teaching", "academic", "curriculum development", "training", "pedagogy"],
    relatedSkills: ["Teaching Methods", "Curriculum Design", "Communication", "Subject Matter Expertise"],
    suitableCareers: [
      {
        title: "School Teacher",
        description: "Educate students in specific subjects and grade levels",
        requiredSkills: ["Teaching", "Classroom Management", "Subject Knowledge", "Communication"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Professor",
        description: "Teach and research at higher education institutions",
        requiredSkills: ["Academic Research", "Teaching", "Subject Expertise", "Publication"],
        salaryRange: "₹10-35 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Educational Consultant",
        description: "Advise on educational strategies and curriculum development",
        requiredSkills: ["Educational Strategy", "Curriculum Design", "Training", "Assessment"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Evolving with online education, EdTech, and personalized learning",
    salaryRange: "₹4-35 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Commerce & Finance",
    description: "Manage financial operations, investments, and commercial activities",
    keywords: ["commerce", "finance", "accounting", "banking", "investment", "financial", "commercial"],
    personalityTraits: ["analytical", "detail-oriented", "ethical", "numerical", "organized", "business-oriented"],
    relatedInterests: ["finance", "accounting", "banking", "investment", "financial analysis", "commerce"],
    relatedSkills: ["Financial Analysis", "Accounting", "Investment Knowledge", "Risk Management"],
    suitableCareers: [
      {
        title: "Chartered Accountant",
        description: "Manage financial records and ensure regulatory compliance",
        requiredSkills: ["Accounting", "Financial Reporting", "Audit", "Taxation"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Investment Banker",
        description: "Facilitate corporate finance and investment transactions",
        requiredSkills: ["Investment Analysis", "Financial Modeling", "Deal Making", "Market Knowledge"],
        salaryRange: "₹15-50 LPA",
        growthLevel: "High"
      },
      {
        title: "Financial Advisor",
        description: "Provide financial planning and investment advice to clients",
        requiredSkills: ["Financial Planning", "Investment Advisory", "Risk Assessment", "Client Relations"],
        salaryRange: "₹6-25 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Critical for economic stability, wealth management, and business growth",
    salaryRange: "₹6-50 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Media & Communication",
    description: "Create, manage, and distribute media content and communications",
    keywords: ["media", "communication", "journalism", "content", "broadcasting", "digital media"],
    personalityTraits: ["communicative", "creative", "curious", "expressive", "social", "storyteller"],
    relatedInterests: ["journalism", "media", "content creation", "broadcasting", "digital media", "communication"],
    relatedSkills: ["Content Creation", "Journalism", "Digital Media", "Communication Skills"],
    suitableCareers: [
      {
        title: "Journalist",
        description: "Research, write, and report news and current events",
        requiredSkills: ["Journalism", "Investigative Reporting", "Writing", "Interview Skills"],
        salaryRange: "₹4-20 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Content Creator",
        description: "Create digital content for various platforms and audiences",
        requiredSkills: ["Content Creation", "Video Production", "Social Media", "Storytelling"],
        salaryRange: "₹5-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Public Relations Manager",
        description: "Manage public image and communications for organizations",
        requiredSkills: ["PR Strategy", "Communication", "Media Relations", "Crisis Management"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Transforming with digital media, social platforms, and content democratization",
    salaryRange: "₹4-25 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Psychology & Human Behavior",
    description: "Study human mind, behavior, and mental processes",
    keywords: ["psychology", "behavior", "mental health", "counseling", "therapy", "human mind"],
    personalityTraits: ["empathetic", "analytical", "patient", "observant", "understanding", "supportive"],
    relatedInterests: ["psychology", "human behavior", "mental health", "counseling", "therapy", "behavioral analysis"],
    relatedSkills: ["Psychological Assessment", "Counseling", "Research Methods", "Human Behavior Analysis"],
    suitableCareers: [
      {
        title: "Clinical Psychologist",
        description: "Diagnose and treat mental health disorders",
        requiredSkills: ["Clinical Psychology", "Assessment", "Therapy", "Diagnosis"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "High"
      },
      {
        title: "Counselor",
        description: "Provide guidance and support for personal and career development",
        requiredSkills: ["Counseling", "Active Listening", "Guidance", "Support"],
        salaryRange: "₹5-18 LPA",
        growthLevel: "Medium"
      },
      {
        title: "HR Manager",
        description: "Manage human resources and organizational development",
        requiredSkills: ["HR Management", "Organizational Psychology", "Employee Relations", "Training"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Growing importance in mental health, organizational behavior, and well-being",
    salaryRange: "₹5-30 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Science & Research",
    description: "Conduct scientific research and advance knowledge in various fields",
    keywords: ["science", "research", "laboratory", "experimentation", "discovery", "scientific method"],
    personalityTraits: ["curious", "analytical", "methodical", "detail-oriented", "persistent", "objective"],
    relatedInterests: ["scientific research", "laboratory work", "experimentation", "discovery", "analysis"],
    relatedSkills: ["Research Methods", "Laboratory Techniques", "Data Analysis", "Scientific Writing"],
    suitableCareers: [
      {
        title: "Research Scientist",
        description: "Conduct scientific research and experiments",
        requiredSkills: ["Research Methodology", "Laboratory Skills", "Data Analysis", "Scientific Writing"],
        salaryRange: "₹8-35 LPA",
        growthLevel: "High"
      },
      {
        title: "Laboratory Technician",
        description: "Support scientific research and conduct laboratory tests",
        requiredSkills: ["Laboratory Techniques", "Quality Control", "Equipment Operation", "Safety"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Data Scientist",
        description: "Analyze complex data to extract insights and patterns",
        requiredSkills: ["Data Analysis", "Machine Learning", "Statistics", "Programming"],
        salaryRange: "₹12-35 LPA",
        growthLevel: "Very High"
      }
    ],
    futureScope: "Critical for innovation, technology advancement, and knowledge creation",
    salaryRange: "₹4-35 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Hospitality & Tourism",
    description: "Provide services and experiences in travel, accommodation, and food service",
    keywords: ["hospitality", "tourism", "travel", "food service", "accommodation", "customer service"],
    personalityTraits: ["service-oriented", "social", "patient", "detail-oriented", "flexible", "multicultural"],
    relatedInterests: ["hospitality", "tourism", "travel", "food service", "customer service", "accommodation"],
    relatedSkills: ["Customer Service", "Hospitality Management", "Communication", "Multilingual Skills"],
    suitableCareers: [
      {
        title: "Hotel Manager",
        description: "Oversee hotel operations and guest services",
        requiredSkills: ["Hospitality Management", "Customer Service", "Operations", "Leadership"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Travel Consultant",
        description: "Plan and arrange travel experiences for clients",
        requiredSkills: ["Travel Planning", "Customer Service", "Destination Knowledge", "Logistics"],
        salaryRange: "₹5-18 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Event Manager",
        description: "Plan and execute events, conferences, and functions",
        requiredSkills: ["Event Planning", "Project Management", "Coordination", "Vendor Management"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Recovering with travel rebound, experiential tourism, and service innovation",
    salaryRange: "₹5-25 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Defense & Civil Services",
    description: "Serve in national defense, security, and civil administration roles",
    keywords: ["defense", "military", "civil services", "security", "national service", "administration"],
    personalityTraits: ["disciplined", "patriotic", "leadership", "strategic", "service-oriented", "resilient"],
    relatedInterests: ["defense", "military service", "civil services", "national security", "administration"],
    relatedSkills: ["Leadership", "Strategic Planning", "Security Knowledge", "Public Administration"],
    suitableCareers: [
      {
        title: "Defense Officer",
        description: "Serve in national defense and security forces",
        requiredSkills: ["Leadership", "Strategic Thinking", "Security Operations", "Discipline"],
        salaryRange: "₹10-30 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Civil Servant",
        description: "Serve in government administration and public services",
        requiredSkills: ["Public Administration", "Policy Implementation", "Governance", "Service"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Security Analyst",
        description: "Analyze security threats and develop protection strategies",
        requiredSkills: ["Security Analysis", "Risk Assessment", "Threat Intelligence", "Strategic Planning"],
        salaryRange: "₹8-22 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Essential for national security, governance, and public service",
    salaryRange: "₹8-30 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Sports & Fitness",
    description: "Promote physical health, sports performance, and fitness training",
    keywords: ["sports", "fitness", "athletics", "physical health", "training", "coaching"],
    personalityTraits: ["energetic", "motivational", "disciplined", "health-conscious", "competitive", "supportive"],
    relatedInterests: ["sports", "fitness", "athletics", "physical health", "training", "coaching"],
    relatedSkills: ["Sports Science", "Fitness Training", "Coaching", "Nutrition Knowledge"],
    suitableCareers: [
      {
        title: "Fitness Trainer",
        description: "Design and implement fitness programs for clients",
        requiredSkills: ["Fitness Training", "Exercise Science", "Nutrition", "Motivation"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Sports Coach",
        description: "Train and develop athletes for competitive performance",
        requiredSkills: ["Coaching", "Sports Science", "Strategy", "Leadership"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Sports Physiotherapist",
        description: "Treat sports injuries and optimize athletic performance",
        requiredSkills: ["Sports Medicine", "Physiotherapy", "Injury Assessment", "Rehabilitation"],
        salaryRange: "₹6-18 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Growing with health consciousness, sports industry, and wellness trends",
    salaryRange: "₹4-20 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Architecture & Planning",
    description: "Design buildings, spaces, and urban environments",
    keywords: ["architecture", "planning", "design", "urban", "construction", "infrastructure"],
    personalityTraits: ["creative", "analytical", "detail-oriented", "visual-thinker", "systematic", "innovative"],
    relatedInterests: ["architecture", "urban planning", "design", "construction", "infrastructure", "spatial design"],
    relatedSkills: ["Architectural Design", "Planning", "CAD Software", "Project Management"],
    suitableCareers: [
      {
        title: "Architect",
        description: "Design buildings and oversee construction projects",
        requiredSkills: ["Architectural Design", "CAD", "Project Management", "Building Codes"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Urban Planner",
        description: "Plan and develop urban spaces and communities",
        requiredSkills: ["Urban Planning", "GIS", "Policy Development", "Community Design"],
        salaryRange: "₹10-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Interior Designer",
        description: "Design interior spaces for functionality and aesthetics",
        requiredSkills: ["Interior Design", "Space Planning", "Material Knowledge", "Client Relations"],
        salaryRange: "₹5-20 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Critical for sustainable development, smart cities, and infrastructure growth",
    salaryRange: "₹5-30 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Biotechnology & Life Sciences",
    description: "Apply biological principles to develop products and solutions",
    keywords: ["biotechnology", "life sciences", "biology", "genetics", "biomedical", "research"],
    personalityTraits: ["analytical", "curious", "detail-oriented", "innovative", "research-oriented", "methodical"],
    relatedInterests: ["biotechnology", "life sciences", "biology", "genetics", "biomedical", "research"],
    relatedSkills: ["Biotechnology", "Laboratory Research", "Genetic Analysis", "Data Analysis"],
    suitableCareers: [
      {
        title: "Biotechnology Engineer",
        description: "Develop biological products and solutions",
        requiredSkills: ["Biotechnology", "Genetic Engineering", "Laboratory Skills", "Research"],
        salaryRange: "₹10-35 LPA",
        growthLevel: "Very High"
      },
      {
        title: "Research Scientist (Life Sciences)",
        description: "Conduct research in biological and life sciences",
        requiredSkills: ["Life Sciences Research", "Laboratory Techniques", "Data Analysis", "Publication"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "High"
      },
      {
        title: "Quality Control Analyst",
        description: "Ensure quality and compliance in biotechnology products",
        requiredSkills: ["Quality Control", "Biotechnology", "Regulatory Knowledge", "Testing"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Revolutionary potential in medicine, agriculture, and environmental solutions",
    salaryRange: "₹6-35 LPA",
    growthLevel: "Very High"
  },
  {
    domainName: "Data Science & AI",
    description: "Extract insights from data and develop artificial intelligence systems",
    keywords: ["data science", "artificial intelligence", "machine learning", "analytics", "big data", "ai"],
    personalityTraits: ["analytical", "logical", "curious", "detail-oriented", "innovative", "problem-solver"],
    relatedInterests: ["data science", "artificial intelligence", "machine learning", "analytics", "programming"],
    relatedSkills: ["Data Analysis", "Machine Learning", "Programming", "Statistics", "AI Development"],
    suitableCareers: [
      {
        title: "Data Scientist",
        description: "Analyze complex data and build predictive models",
        requiredSkills: ["Data Science", "Machine Learning", "Statistics", "Programming"],
        salaryRange: "₹12-35 LPA",
        growthLevel: "Very High"
      },
      {
        title: "Machine Learning Engineer",
        description: "Build and deploy machine learning systems and models",
        requiredSkills: ["Machine Learning", "Deep Learning", "MLOps", "Programming"],
        salaryRange: "₹15-40 LPA",
        growthLevel: "Very High"
      },
      {
        title: "AI Research Scientist",
        description: "Research and develop new artificial intelligence technologies",
        requiredSkills: ["AI Research", "Deep Learning", "Neural Networks", "Innovation"],
        salaryRange: "₹18-50 LPA",
        growthLevel: "Very High"
      }
    ],
    futureScope: "Transformative potential across all industries with automation and intelligence",
    salaryRange: "₹12-50 LPA",
    growthLevel: "Very High"
  },
  {
    domainName: "Animation & Gaming",
    description: "Create animated content and interactive gaming experiences",
    keywords: ["animation", "gaming", "game development", "visual effects", "interactive media"],
    personalityTraits: ["creative", "imaginative", "detail-oriented", "technical", "storyteller", "innovative"],
    relatedInterests: ["animation", "gaming", "game development", "visual effects", "interactive media"],
    relatedSkills: ["Animation", "Game Development", "Visual Effects", "Creative Software"],
    suitableCareers: [
      {
        title: "Game Developer",
        description: "Design and develop video games and interactive experiences",
        requiredSkills: ["Game Development", "Programming", "Game Design", "Graphics"],
        salaryRange: "₹8-30 LPA",
        growthLevel: "High"
      },
      {
        title: "3D Animator",
        description: "Create 3D animations and visual effects",
        requiredSkills: ["3D Animation", "Modeling", "Visual Effects", "Creative Software"],
        salaryRange: "₹6-25 LPA",
        growthLevel: "High"
      },
      {
        title: "Game Designer",
        description: "Design gameplay mechanics and user experiences",
        requiredSkills: ["Game Design", "Level Design", "User Experience", "Creative Writing"],
        salaryRange: "₹8-25 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Expanding rapidly with AR/VR, mobile gaming, and interactive entertainment",
    salaryRange: "₹6-30 LPA",
    growthLevel: "High"
  },
  {
    domainName: "Social Work & NGO",
    description: "Work for social causes, community development, and non-profit organizations",
    keywords: ["social work", "ngo", "community", "social causes", "non-profit", "development"],
    personalityTraits: ["empathetic", "altruistic", "patient", "service-oriented", "advocate", "compassionate"],
    relatedInterests: ["social work", "community development", "social causes", "non-profit", "advocacy"],
    relatedSkills: ["Social Work", "Community Development", "Advocacy", "Program Management"],
    suitableCareers: [
      {
        title: "Social Worker",
        description: "Help individuals and communities overcome challenges",
        requiredSkills: ["Social Work", "Counseling", "Case Management", "Advocacy"],
        salaryRange: "₹4-15 LPA",
        growthLevel: "Medium"
      },
      {
        title: "NGO Manager",
        description: "Manage non-profit organizations and social programs",
        requiredSkills: ["NGO Management", "Program Development", "Fundraising", "Leadership"],
        salaryRange: "₹6-20 LPA",
        growthLevel: "Medium"
      },
      {
        title: "Community Development Officer",
        description: "Lead community development programs and initiatives",
        requiredSkills: ["Community Development", "Program Management", "Stakeholder Engagement", "Planning"],
        salaryRange: "₹8-22 LPA",
        growthLevel: "Medium"
      }
    ],
    futureScope: "Critical for social justice, community development, and humanitarian causes",
    salaryRange: "₹4-22 LPA",
    growthLevel: "Medium"
  },
  {
    domainName: "Entrepreneurship & Startups",
    description: "Create, innovate, and grow new business ventures",
    keywords: ["entrepreneurship", "startup", "innovation", "business creation", "venture", "innovation"],
    personalityTraits: ["ambitious", "risk-taker", "innovative", "leader", "resilient", "visionary"],
    relatedInterests: ["entrepreneurship", "startups", "innovation", "business creation", "venture building"],
    relatedSkills: ["Business Planning", "Innovation", "Leadership", "Risk Management", "Strategic Thinking"],
    suitableCareers: [
      {
        title: "Startup Founder",
        description: "Create and grow innovative business ventures",
        requiredSkills: ["Entrepreneurship", "Innovation", "Business Planning", "Leadership"],
        salaryRange: "₹5-100+ LPA",
        growthLevel: "Very High"
      },
      {
        title: "Product Manager",
        description: "Oversee product development and strategy in tech companies",
        requiredSkills: ["Product Management", "Strategy", "User Research", "Analytics"],
        salaryRange: "₹15-45 LPA",
        growthLevel: "High"
      },
      {
        title: "Business Development Manager",
        description: "Identify and develop new business opportunities",
        requiredSkills: ["Business Development", "Sales", "Strategy", "Relationship Building"],
        salaryRange: "₹10-35 LPA",
        growthLevel: "High"
      }
    ],
    futureScope: "Driving innovation, economic growth, and new business models",
    salaryRange: "₹5-100+ LPA",
    growthLevel: "Very High"
  }
]

export const getDomainByName = (domainName: string): Domain | undefined => {
  return domains.find(domain => domain.domainName === domainName)
}

export const getDomainsByKeywords = (keywords: string[]): Domain[] => {
  return domains.filter(domain => 
    keywords.some(keyword => 
      keywords.some(userKeyword => 
        userKeyword.toLowerCase().includes(keyword.toLowerCase()) || 
        keyword.toLowerCase().includes(userKeyword.toLowerCase())
      )
    )
  )
}

export const getDomainsByPersonality = (personalityTraits: string[]): Domain[] => {
  return domains.filter(domain => 
    domain.personalityTraits.some(trait => 
      personalityTraits.some(userTrait => 
        userTrait.toLowerCase().includes(trait.toLowerCase()) || 
        trait.toLowerCase().includes(userTrait.toLowerCase())
      )
    )
  )
}

export const getDomainsByInterests = (interests: string[]): Domain[] => {
  return domains.filter(domain => 
    domain.relatedInterests.some(interest => 
      interests.some(userInterest => 
        userInterest.toLowerCase().includes(interest.toLowerCase()) || 
        interest.toLowerCase().includes(userInterest.toLowerCase())
      )
    )
  )
}
