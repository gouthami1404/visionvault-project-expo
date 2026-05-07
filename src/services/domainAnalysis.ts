import { domains, getDomainsByKeywords, getDomainsByPersonality, getDomainsByInterests } from '../data/domains'

export interface AssessmentAnswer {
  questionId: number
  answer: string
  confidence: number
}

export interface OptionMapping {
  domains: string[]
  interests: string[]
  personalityTraits: string[]
  skills: string[]
  workStyles: string[]
  weight: number
}

export interface QuestionAnalysis {
  questionId: number
  question: string
  options: {
    text: string
    mapping: OptionMapping
  }[]
}

export interface DomainScore {
  domainName: string
  score: number
  matchPercentage: number
  matchingInterests: string[]
  matchingPersonalityTraits: string[]
  matchingSkills: string[]
}

export interface PersonalityAnalysis {
  traits: { [key: string]: number }
  topTraits: string[]
  confidence: number
}

export interface InterestAnalysis {
  interests: { [key: string]: number }
  topInterests: string[]
  confidence: number
}

export interface AnalysisResults {
  personalityAnalysis: PersonalityAnalysis
  interestAnalysis: InterestAnalysis
  domainScores: DomainScore[]
  topDomains: DomainScore[]
  confidence: number
  recommendedCareers: any[]
}

// Enhanced question dataset with proper domain mapping
export const enhancedQuestions: QuestionAnalysis[] = [
  {
    questionId: 1,
    question: "What type of activity excites you most?",
    options: [
      {
        text: "Solving logical problems",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["programming", "technology", "engineering", "problem solving"],
          personalityTraits: ["analytical", "logical", "problem-solver"],
          skills: ["logic", "programming", "critical thinking"],
          workStyles: ["technical", "analytical", "independent"],
          weight: 10
        }
      },
      {
        text: "Designing or creating content",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "animation"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative software", "visual communication"],
          workStyles: ["creative", "collaborative", "flexible"],
          weight: 10
        }
      },
      {
        text: "Helping people",
        mapping: {
          domains: ["Medical & Healthcare", "Social Work & NGO", "Psychology & Human Behavior"],
          interests: ["healthcare", "medicine", "social work", "psychology"],
          personalityTraits: ["empathetic", "caring", "supportive"],
          skills: ["communication", "empathy", "counseling"],
          workStyles: ["service-oriented", "collaborative", "supportive"],
          weight: 10
        }
      },
      {
        text: "Leading teams",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "management", "business", "strategy"],
          personalityTraits: ["leader", "confident", "strategic"],
          skills: ["leadership", "management", "strategic planning"],
          workStyles: ["leadership", "collaborative", "strategic"],
          weight: 10
        }
      },
      {
        text: "Managing business ideas",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["business", "entrepreneurship", "innovation", "strategy"],
          personalityTraits: ["entrepreneurial", "strategic", "business-oriented"],
          skills: ["business planning", "innovation", "risk management"],
          workStyles: ["entrepreneurial", "independent", "strategic"],
          weight: 10
        }
      }
    ]
  },
  {
    questionId: 2,
    question: "How do your friends usually describe you?",
    options: [
      {
        text: "Analytical",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI", "Science & Research"],
          interests: ["technology", "research", "data analysis", "science"],
          personalityTraits: ["analytical", "logical", "detail-oriented"],
          skills: ["analysis", "critical thinking", "research"],
          workStyles: ["analytical", "methodical", "independent"],
          weight: 8
        }
      },
      {
        text: "Creative",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "animation"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative software", "artistic"],
          workStyles: ["creative", "flexible", "expressive"],
          weight: 8
        }
      },
      {
        text: "Caring",
        mapping: {
          domains: ["Medical & Healthcare", "Social Work & NGO", "Psychology & Human Behavior"],
          interests: ["healthcare", "social work", "psychology", "counseling"],
          personalityTraits: ["empathetic", "caring", "supportive"],
          skills: ["empathy", "communication", "counseling"],
          workStyles: ["service-oriented", "supportive", "collaborative"],
          weight: 8
        }
      },
      {
        text: "Confident leader",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "management", "business", "strategy"],
          personalityTraits: ["leader", "confident", "charismatic"],
          skills: ["leadership", "communication", "strategic thinking"],
          workStyles: ["leadership", "collaborative", "strategic"],
          weight: 8
        }
      },
      {
        text: "Good communicator",
        mapping: {
          domains: ["Media & Communication", "Business & Management"],
          interests: ["communication", "media", "writing", "public speaking"],
          personalityTraits: ["communicative", "social", "persuasive"],
          skills: ["communication", "writing", "presentation"],
          workStyles: ["collaborative", "communicative", "social"],
          weight: 8
        }
      }
    ]
  },
  {
    questionId: 3,
    question: "Which type of challenge do you enjoy solving?",
    options: [
      {
        text: "Technical challenges",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technology", "engineering", "programming", "technical"],
          personalityTraits: ["analytical", "technical", "problem-solver"],
          skills: ["technical problem solving", "engineering", "programming"],
          workStyles: ["technical", "analytical", "detail-oriented"],
          weight: 9
        }
      },
      {
        text: "Creative challenges",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "innovation"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["creative problem solving", "design", "artistic"],
          workStyles: ["creative", "flexible", "innovative"],
          weight: 9
        }
      },
      {
        text: "Human/social problems",
        mapping: {
          domains: ["Medical & Healthcare", "Social Work & NGO", "Psychology & Human Behavior"],
          interests: ["social issues", "healthcare", "psychology", "counseling"],
          personalityTraits: ["empathetic", "social", "people-oriented"],
          skills: ["problem solving", "communication", "empathy"],
          workStyles: ["service-oriented", "collaborative", "supportive"],
          weight: 9
        }
      },
      {
        text: "Business challenges",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["business", "strategy", "management", "entrepreneurship"],
          personalityTraits: ["strategic", "business-oriented", "analytical"],
          skills: ["business analysis", "strategic planning", "leadership"],
          workStyles: ["strategic", "analytical", "leadership"],
          weight: 9
        }
      },
      {
        text: "Research problems",
        mapping: {
          domains: ["Science & Research", "Data Science & AI", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 9
        }
      }
    ]
  },
  {
    questionId: 4,
    question: "What kind of environment would you enjoy working in?",
    options: [
      {
        text: "Tech company",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technology", "programming", "innovation", "tech"],
          personalityTraits: ["analytical", "innovative", "tech-savvy"],
          skills: ["technical skills", "programming", "system design"],
          workStyles: ["technical", "fast-paced", "innovative"],
          weight: 8
        }
      },
      {
        text: "Creative studio",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "multimedia"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative software", "artistic"],
          workStyles: ["creative", "collaborative", "flexible"],
          weight: 8
        }
      },
      {
        text: "Healthcare environment",
        mapping: {
          domains: ["Medical & Healthcare"],
          interests: ["healthcare", "medicine", "biology", "patient care"],
          personalityTraits: ["empathetic", "caring", "service-oriented"],
          skills: ["medical knowledge", "patient care", "communication"],
          workStyles: ["service-oriented", "structured", "caring"],
          weight: 8
        }
      },
      {
        text: "Corporate office",
        mapping: {
          domains: ["Business & Management", "Commerce & Finance"],
          interests: ["business", "management", "finance", "corporate"],
          personalityTraits: ["professional", "organized", "strategic"],
          skills: ["business management", "communication", "strategic planning"],
          workStyles: ["professional", "structured", "collaborative"],
          weight: 8
        }
      },
      {
        text: "Research laboratory",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "laboratory techniques", "data analysis"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 8
        }
      }
    ]
  },
  {
    questionId: 5,
    question: "What motivates you most?",
    options: [
      {
        text: "Innovation",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI", "Entrepreneurship & Startups"],
          interests: ["innovation", "technology", "research", "entrepreneurship"],
          personalityTraits: ["innovative", "curious", "forward-thinking"],
          skills: ["innovation", "creative thinking", "problem solving"],
          workStyles: ["innovative", "creative", "forward-thinking"],
          weight: 9
        }
      },
      {
        text: "Helping society",
        mapping: {
          domains: ["Medical & Healthcare", "Social Work & NGO", "Psychology & Human Behavior"],
          interests: ["social impact", "healthcare", "psychology", "community"],
          personalityTraits: ["empathetic", "altruistic", "service-oriented"],
          skills: ["empathy", "communication", "social impact"],
          workStyles: ["service-oriented", "collaborative", "meaningful"],
          weight: 9
        }
      },
      {
        text: "Financial success",
        mapping: {
          domains: ["Business & Management", "Commerce & Finance", "Entrepreneurship & Startups"],
          interests: ["business", "finance", "investment", "wealth"],
          personalityTraits: ["ambitious", "goal-oriented", "pragmatic"],
          skills: ["financial analysis", "business planning", "investment"],
          workStyles: ["results-oriented", "strategic", "ambitious"],
          weight: 9
        }
      },
      {
        text: "Creativity",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "innovation"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["creative skills", "design", "artistic"],
          workStyles: ["creative", "expressive", "flexible"],
          weight: 9
        }
      },
      {
        text: "Discovery & research",
        mapping: {
          domains: ["Science & Research", "Data Science & AI", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "discovery", "experimentation"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "critical thinking", "data analysis"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 9
        }
      }
    ]
  },
  {
    questionId: 6,
    question: "What would you enjoy learning practically?",
    options: [
      {
        text: "Coding and AI",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["programming", "technology", "AI", "machine learning"],
          personalityTraits: ["analytical", "logical", "technical"],
          skills: ["programming", "AI development", "problem solving"],
          workStyles: ["technical", "logical", "hands-on"],
          weight: 10
        }
      },
      {
        text: "Medical procedures",
        mapping: {
          domains: ["Medical & Healthcare"],
          interests: ["medicine", "biology", "healthcare", "patient care"],
          personalityTraits: ["empathetic", "detail-oriented", "service-oriented"],
          skills: ["medical procedures", "patient care", "diagnostic"],
          workStyles: ["service-oriented", "structured", "caring"],
          weight: 10
        }
      },
      {
        text: "Business management",
        mapping: {
          domains: ["Business & Management", "Commerce & Finance"],
          interests: ["business", "management", "strategy", "leadership"],
          personalityTraits: ["strategic", "organized", "leader"],
          skills: ["business management", "strategic planning", "leadership"],
          workStyles: ["strategic", "organized", "leadership"],
          weight: 10
        }
      },
      {
        text: "Graphic designing",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "graphics", "visual"],
          personalityTraits: ["creative", "artistic", "detail-oriented"],
          skills: ["graphic design", "visual communication", "creative software"],
          workStyles: ["creative", "visual", "detail-oriented"],
          weight: 10
        }
      },
      {
        text: "Scientific research",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 10
        }
      }
    ]
  },
  {
    questionId: 7,
    question: "Which activity sounds most enjoyable?",
    options: [
      {
        text: "Building apps",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["programming", "technology", "app development", "innovation"],
          personalityTraits: ["creative", "technical", "problem-solver"],
          skills: ["app development", "programming", "UI/UX"],
          workStyles: ["technical", "creative", "hands-on"],
          weight: 8
        }
      },
      {
        text: "Conducting experiments",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "laboratory techniques", "data analysis"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 8
        }
      },
      {
        text: "Organizing events",
        mapping: {
          domains: ["Business & Management", "Hospitality & Tourism"],
          interests: ["event management", "planning", "coordination", "logistics"],
          personalityTraits: ["organized", "social", "detail-oriented"],
          skills: ["event planning", "project management", "coordination"],
          workStyles: ["organized", "collaborative", "detail-oriented"],
          weight: 8
        }
      },
      {
        text: "Designing products",
        mapping: {
          domains: ["Design & Creative Arts", "Engineering & Technology"],
          interests: ["design", "product development", "innovation", "user experience"],
          personalityTraits: ["creative", "innovative", "user-focused"],
          skills: ["product design", "user research", "prototyping"],
          workStyles: ["creative", "user-focused", "collaborative"],
          weight: 8
        }
      },
      {
        text: "Teaching others",
        mapping: {
          domains: ["Education & Teaching", "Psychology & Human Behavior"],
          interests: ["education", "teaching", "knowledge sharing", "mentoring"],
          personalityTraits: ["empathetic", "patient", "supportive"],
          skills: ["teaching", "communication", "knowledge transfer"],
          workStyles: ["supportive", "collaborative", "knowledgeable"],
          weight: 8
        }
      }
    ]
  },
  {
    questionId: 8,
    question: "What type of projects excite you most?",
    options: [
      {
        text: "Technology projects",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technology", "programming", "AI", "innovation"],
          personalityTraits: ["technical", "innovative", "problem-solver"],
          skills: ["technical skills", "programming", "system design"],
          workStyles: ["technical", "innovative", "hands-on"],
          weight: 9
        }
      },
      {
        text: "Social impact projects",
        mapping: {
          domains: ["Social Work & NGO", "Medical & Healthcare"],
          interests: ["social impact", "community", "healthcare", "psychology"],
          personalityTraits: ["empathetic", "altruistic", "service-oriented"],
          skills: ["social impact", "community development", "advocacy"],
          workStyles: ["service-oriented", "collaborative", "meaningful"],
          weight: 9
        }
      },
      {
        text: "Business ideas",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["business", "entrepreneurship", "innovation", "strategy"],
          personalityTraits: ["strategic", "ambitious", "business-oriented"],
          skills: ["business planning", "innovation", "strategic thinking"],
          workStyles: ["strategic", "entrepreneurial", "ambitious"],
          weight: 9
        }
      },
      {
        text: "Creative design projects",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "multimedia"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative software", "artistic"],
          workStyles: ["creative", "expressive", "flexible"],
          weight: 9
        }
      },
      {
        text: "Research-based projects",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 9
        }
      }
    ]
  },
  {
    questionId: 9,
    question: "Which skill would you most like to master?",
    options: [
      {
        text: "Programming",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["programming", "technology", "software", "AI"],
          personalityTraits: ["analytical", "logical", "technical"],
          skills: ["programming", "problem solving", "system design"],
          workStyles: ["technical", "logical", "detail-oriented"],
          weight: 10
        }
      },
      {
        text: "Leadership",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "management", "strategy", "business"],
          personalityTraits: ["leader", "confident", "strategic"],
          skills: ["leadership", "management", "strategic planning"],
          workStyles: ["leadership", "collaborative", "strategic"],
          weight: 10
        }
      },
      {
        text: "Communication",
        mapping: {
          domains: ["Media & Communication", "Business & Management"],
          interests: ["communication", "media", "writing", "public speaking"],
          personalityTraits: ["communicative", "social", "persuasive"],
          skills: ["communication", "writing", "presentation"],
          workStyles: ["collaborative", "communicative", "social"],
          weight: 10
        }
      },
      {
        text: "Designing",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "visual"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative software", "artistic"],
          workStyles: ["creative", "visual", "detail-oriented"],
          weight: 10
        }
      },
      {
        text: "Research analysis",
        mapping: {
          domains: ["Science & Research", "Data Science & AI", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "data analysis", "experimentation"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 10
        }
      }
    ]
  },
  {
    questionId: 10,
    question: "What type of future work style do you prefer?",
    options: [
      {
        text: "Flexible creative work",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "creative", "flexible work"],
          personalityTraits: ["creative", "independent", "flexible"],
          skills: ["creative skills", "self-management", "time management"],
          workStyles: ["flexible", "creative", "independent"],
          weight: 8
        }
      },
      {
        text: "Office/tech environment",
        mapping: {
          domains: ["Engineering & Technology", "Business & Management", "Commerce & Finance"],
          interests: ["technology", "business", "corporate", "structured work"],
          personalityTraits: ["professional", "organized", "analytical"],
          skills: ["technical skills", "business management", "collaboration"],
          workStyles: ["professional", "structured", "collaborative"],
          weight: 8
        }
      },
      {
        text: "Public service",
        mapping: {
          domains: ["Medical & Healthcare", "Social Work & NGO", "Law & Public Administration"],
          interests: ["public service", "healthcare", "social work", "governance"],
          personalityTraits: ["service-oriented", "ethical", "principled"],
          skills: ["public administration", "policy", "service"],
          workStyles: ["service-oriented", "structured", "ethical"],
          weight: 8
        }
      },
      {
        text: "Entrepreneurial work",
        mapping: {
          domains: ["Entrepreneurship & Startups", "Business & Management"],
          interests: ["entrepreneurship", "business", "innovation", "risk-taking"],
          personalityTraits: ["ambitious", "risk-taker", "innovative"],
          skills: ["business planning", "innovation", "risk management"],
          workStyles: ["entrepreneurial", "independent", "ambitious"],
          weight: 8
        }
      },
      {
        text: "Research-oriented work",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 8
        }
      }
    ]
  },
  {
    questionId: 11,
    question: "When working on a project, what role do you usually prefer?",
    options: [
      {
        text: "Solving technical issues",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technical", "problem solving", "engineering", "programming"],
          personalityTraits: ["analytical", "technical", "problem-solver"],
          skills: ["technical problem solving", "engineering", "programming"],
          workStyles: ["technical", "analytical", "hands-on"],
          weight: 9
        }
      },
      {
        text: "Designing visuals or presentations",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "visual", "creative"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "visual communication", "creative software"],
          workStyles: ["creative", "visual", "detail-oriented"],
          weight: 9
        }
      },
      {
        text: "Leading team",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "management", "teamwork", "strategy"],
          personalityTraits: ["leader", "confident", "strategic"],
          skills: ["leadership", "management", "strategic planning"],
          workStyles: ["leadership", "collaborative", "strategic"],
          weight: 9
        }
      },
      {
        text: "Researching information",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "data analysis", "experimentation"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 9
        }
      },
      {
        text: "Managing schedules and planning",
        mapping: {
          domains: ["Business & Management", "Hospitality & Tourism"],
          interests: ["planning", "organization", "coordination", "management"],
          personalityTraits: ["organized", "detail-oriented", "strategic"],
          skills: ["project management", "planning", "coordination"],
          workStyles: ["organized", "strategic", "detail-oriented"],
          weight: 9
        }
      }
    ]
  },
  {
    questionId: 12,
    question: "What type of YouTube videos or content do you watch most often?",
    options: [
      {
        text: "Technology or coding",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technology", "programming", "coding", "AI"],
          personalityTraits: ["analytical", "curious", "tech-savvy"],
          skills: ["technical learning", "programming", "problem solving"],
          workStyles: ["technical", "self-learning", "analytical"],
          weight: 7
        }
      },
      {
        text: "Medical or science facts",
        mapping: {
          domains: ["Medical & Healthcare", "Science & Research", "Biotechnology & Life Sciences"],
          interests: ["medicine", "science", "biology", "healthcare"],
          personalityTraits: ["curious", "analytical", "knowledge-seeking"],
          skills: ["scientific knowledge", "research", "critical thinking"],
          workStyles: ["research-oriented", "knowledge-seeking", "analytical"],
          weight: 7
        }
      },
      {
        text: "Business and finance",
        mapping: {
          domains: ["Business & Management", "Commerce & Finance"],
          interests: ["business", "finance", "investment", "economics"],
          personalityTraits: ["ambitious", "strategic", "business-oriented"],
          skills: ["business analysis", "financial planning", "strategic thinking"],
          workStyles: ["strategic", "analytical", "business-oriented"],
          weight: 7
        }
      },
      {
        text: "Art, animation, or design",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["art", "animation", "design", "creative"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["artistic", "creative", "design"],
          workStyles: ["creative", "expressive", "flexible"],
          weight: 7
        }
      },
      {
        text: "Motivational leadership content",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "motivation", "self-improvement", "business"],
          personalityTraits: ["leader", "ambitious", "growth-oriented"],
          skills: ["leadership", "motivation", "strategic thinking"],
          workStyles: ["leadership", "ambitious", "growth-oriented"],
          weight: 7
        }
      }
    ]
  },
  {
    questionId: 13,
    question: "What kind of impact do you want to create in the future?",
    options: [
      {
        text: "Technological innovation",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["technology", "innovation", "programming", "AI"],
          personalityTraits: ["innovative", "forward-thinking", "problem-solver"],
          skills: ["innovation", "technical skills", "problem solving"],
          workStyles: ["innovative", "technical", "forward-thinking"],
          weight: 10
        }
      },
      {
        text: "Improving healthcare",
        mapping: {
          domains: ["Medical & Healthcare"],
          interests: ["healthcare", "medicine", "biology", "patient care"],
          personalityTraits: ["empathetic", "service-oriented", "altruistic"],
          skills: ["medical knowledge", "patient care", "healthcare systems"],
          workStyles: ["service-oriented", "caring", "meaningful"],
          weight: 10
        }
      },
      {
        text: "Helping society",
        mapping: {
          domains: ["Social Work & NGO", "Psychology & Human Behavior"],
          interests: ["social work", "community", "psychology", "counseling"],
          personalityTraits: ["empathetic", "altruistic", "service-oriented"],
          skills: ["social impact", "community development", "advocacy"],
          workStyles: ["service-oriented", "collaborative", "meaningful"],
          weight: 10
        }
      },
      {
        text: "Creating businesses/jobs",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["business", "entrepreneurship", "innovation", "economics"],
          personalityTraits: ["ambitious", "strategic", "business-oriented"],
          skills: ["business planning", "innovation", "leadership"],
          workStyles: ["strategic", "entrepreneurial", "ambitious"],
          weight: 10
        }
      },
      {
        text: "Inspiring people creatively",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["art", "design", "creative", "inspiration"],
          personalityTraits: ["creative", "innovative", "inspirational"],
          skills: ["creative", "artistic", "design"],
          workStyles: ["creative", "expressive", "inspirational"],
          weight: 10
        }
      }
    ]
  },
  {
    questionId: 14,
    question: "What are you naturally better at?",
    options: [
      {
        text: "Problem-solving",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI", "Science & Research"],
          interests: ["problem solving", "technology", "research", "analysis"],
          personalityTraits: ["analytical", "logical", "detail-oriented"],
          skills: ["problem solving", "critical thinking", "analysis"],
          workStyles: ["analytical", "methodical", "independent"],
          weight: 9
        }
      },
      {
        text: "Creativity",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["creativity", "design", "art", "innovation"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["creative", "design", "artistic"],
          workStyles: ["creative", "expressive", "flexible"],
          weight: 9
        }
      },
      {
        text: "Communication",
        mapping: {
          domains: ["Media & Communication", "Business & Management"],
          interests: ["communication", "media", "writing", "public speaking"],
          personalityTraits: ["communicative", "social", "persuasive"],
          skills: ["communication", "writing", "presentation"],
          workStyles: ["collaborative", "communicative", "social"],
          weight: 9
        }
      },
      {
        text: "Leadership",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["leadership", "management", "strategy", "teamwork"],
          personalityTraits: ["leader", "confident", "strategic"],
          skills: ["leadership", "management", "strategic planning"],
          workStyles: ["leadership", "collaborative", "strategic"],
          weight: 9
        }
      },
      {
        text: "Observation",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "observation"],
          personalityTraits: ["analytical", "curious", "detail-oriented"],
          skills: ["observation", "data analysis", "research methods"],
          workStyles: ["research-oriented", "methodical", "observant"],
          weight: 9
        }
      }
    ]
  },
  {
    questionId: 15,
    question: "What type of future career sounds most exciting to you?",
    options: [
      {
        text: "Engineer or AI Expert",
        mapping: {
          domains: ["Engineering & Technology", "Data Science & AI"],
          interests: ["engineering", "technology", "AI", "programming"],
          personalityTraits: ["analytical", "technical", "innovative"],
          skills: ["engineering", "programming", "AI development"],
          workStyles: ["technical", "innovative", "problem-solving"],
          weight: 10
        }
      },
      {
        text: "Doctor or Healthcare Professional",
        mapping: {
          domains: ["Medical & Healthcare"],
          interests: ["medicine", "healthcare", "biology", "patient care"],
          personalityTraits: ["empathetic", "service-oriented", "caring"],
          skills: ["medical knowledge", "patient care", "diagnostic"],
          workStyles: ["service-oriented", "caring", "structured"],
          weight: 10
        }
      },
      {
        text: "Entrepreneur or Manager",
        mapping: {
          domains: ["Business & Management", "Entrepreneurship & Startups"],
          interests: ["business", "management", "entrepreneurship", "strategy"],
          personalityTraits: ["ambitious", "leader", "strategic"],
          skills: ["business management", "leadership", "strategic planning"],
          workStyles: ["strategic", "leadership", "ambitious"],
          weight: 10
        }
      },
      {
        text: "Designer or Animator",
        mapping: {
          domains: ["Design & Creative Arts", "Animation & Gaming"],
          interests: ["design", "art", "animation", "creative"],
          personalityTraits: ["creative", "innovative", "artistic"],
          skills: ["design", "creative", "artistic"],
          workStyles: ["creative", "expressive", "flexible"],
          weight: 10
        }
      },
      {
        text: "Scientist or Researcher",
        mapping: {
          domains: ["Science & Research", "Biotechnology & Life Sciences"],
          interests: ["research", "science", "experimentation", "discovery"],
          personalityTraits: ["analytical", "curious", "methodical"],
          skills: ["research methods", "data analysis", "critical thinking"],
          workStyles: ["research-oriented", "methodical", "independent"],
          weight: 10
        }
      }
    ]
  }
]

// Main analysis engine
export const analyzeAssessmentAnswers = (answers: AssessmentAnswer[]): AnalysisResults => {
  // Initialize scores
  const domainScores: { [key: string]: number } = {}
  const personalityScores: { [key: string]: number } = {}
  const interestScores: { [key: string]: number } = {}
  const skillScores: { [key: string]: number } = {}
  const workStyleScores: { [key: string]: number } = {}

  // Process each answer
  answers.forEach(answer => {
    const question = enhancedQuestions.find(q => q.questionId === answer.questionId)
    if (question) {
      const selectedOption = question.options.find(o => o.text === answer.answer)
      if (selectedOption) {
        const mapping = selectedOption.mapping
        
        // Update domain scores
        mapping.domains.forEach(domain => {
          domainScores[domain] = (domainScores[domain] || 0) + mapping.weight
        })
        
        // Update personality scores
        mapping.personalityTraits.forEach(trait => {
          personalityScores[trait] = (personalityScores[trait] || 0) + mapping.weight
        })
        
        // Update interest scores
        mapping.interests.forEach(interest => {
          interestScores[interest] = (interestScores[interest] || 0) + mapping.weight
        })
        
        // Update skill scores
        mapping.skills.forEach(skill => {
          skillScores[skill] = (skillScores[skill] || 0) + mapping.weight
        })
        
        // Update work style scores
        mapping.workStyles.forEach(workStyle => {
          workStyleScores[workStyle] = (workStyleScores[workStyle] || 0) + mapping.weight
        })
      }
    }
  })

  // Calculate top domains with percentages
  const totalDomainScore = Object.values(domainScores).reduce((sum, score) => sum + score, 0)
  const domainScoresWithPercentage: DomainScore[] = Object.entries(domainScores)
    .map(([domainName, score]) => ({
      domainName,
      score,
      matchPercentage: Math.round((score / totalDomainScore) * 100)
    }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 3)

  // Get top 3 domains
  const topDomains = domainScoresWithPercentage.slice(0, 3)

  // Get detailed domain information
  const topDomainDetails = topDomains.map(domainScore => {
    const domain = domains.find(d => d.domainName === domainScore.domainName)
    return {
      domainName: domainScore.domainName,
      score: domainScore.score,
      matchPercentage: domainScore.matchPercentage,
      matchingInterests: domain?.relatedInterests.filter(interest => 
        interestScores[interest] && interestScores[interest] > 0
      ) || [],
      matchingPersonalityTraits: domain?.personalityTraits.filter(trait => 
        personalityScores[trait] && personalityScores[trait] > 0
      ) || [],
      matchingSkills: domain?.relatedSkills.filter(skill => 
        skillScores[skill] && skillScores[skill] > 0
      ) || []
    }
  })

  // Calculate top personality traits
  const totalPersonalityScore = Object.values(personalityScores).reduce((sum, score) => sum + score, 0)
  const topPersonalityTraits = Object.entries(personalityScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([trait]) => trait)

  // Calculate top interests
  const totalInterestScore = Object.values(interestScores).reduce((sum, score) => sum + score, 0)
  const topInterests = Object.entries(interestScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([interest]) => interest)

  // Calculate overall confidence
  const totalPossibleScore = answers.reduce((sum, answer) => sum + answer.confidence, 0)
  const averageConfidence = Math.round(totalPossibleScore / answers.length)

  // Generate career recommendations based on top domains
  const recommendedCareers = topDomainDetails.flatMap(domainDetail => {
    const domain = domains.find(d => d.domainName === domainDetail.domainName)
    return domain?.suitableCareers.slice(0, 4) || []
  })

  return {
    personalityAnalysis: {
      traits: personalityScores,
      topTraits: topPersonalityTraits,
      confidence: averageConfidence
    },
    interestAnalysis: {
      interests: interestScores,
      topInterests: topInterests,
      confidence: averageConfidence
    },
    domainScores: domainScoresWithPercentage,
    topDomains: topDomainDetails,
    confidence: averageConfidence,
    recommendedCareers
  }
}

export const getDomainRecommendations = (analysis: AnalysisResults) => {
  return analysis.topDomains.map(domain => {
    const domainInfo = domains.find(d => d.domainName === domain.domainName)
    return {
      domainName: domain.domainName,
      matchPercentage: domain.matchPercentage,
      description: domainInfo?.description || '',
      matchingInterests: domain.matchingInterests,
      matchingPersonalityTraits: domain.matchingPersonalityTraits,
      matchingSkills: domain.matchingSkills,
      futureScope: domainInfo?.futureScope || '',
      salaryRange: domainInfo?.salaryRange || '',
      growthLevel: domainInfo?.growthLevel || 'Medium',
      whyItSuits: `Based on your assessment, you show strong aptitude for ${domain.domainName.toLowerCase()}. Your interests in ${domain.matchingInterests.slice(0, 3).join(', ')} and personality traits like ${domain.matchingPersonalityTraits.slice(0, 2).join(' and ')} align perfectly with this domain.`
    }
  })
}

export const getCareerRecommendations = (analysis: AnalysisResults) => {
  return analysis.recommendedCareers.map((career, index) => ({
    ...career,
    id: index + 1,
    domainMatch: analysis.topDomains.find(d => 
      d.domainName === domains.find(domain => 
        domain.suitableCareers.some(c => c.title === career.title)
      )?.domainName
    )?.domainName || 'Unknown'
  }))
}

export const getSkillRecommendations = (analysis: AnalysisResults) => {
  const allRecommendedSkills = analysis.topDomains.flatMap(domain => domain.matchingSkills)
  const uniqueSkills = Array.from(new Set(allRecommendedSkills))
  
  return uniqueSkills.slice(0, 9).map(skill => ({
    skill,
    importance: analysis.topDomains.some(domain => domain.matchingSkills.includes(skill)) ? 'High' : 'Medium',
    relatedDomains: analysis.topDomains
      .filter(domain => domain.matchingSkills.includes(skill))
      .map(domain => domain.domainName)
  }))
}
