"use client"

import { useState } from "react"
import { 
  MessageSquare, 
  Users, 
  Briefcase, 
  FileText, 
  Target, 
  Globe,
  ChevronDown,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Star,
  Check
} from "lucide-react"

// Color constants
const ANTIQUE_WHITE = "#FAEBD7"
const PUCE = "#CC8899"
const PUCE_LIGHT = "#E8B4C4"
const PUCE_DARK = "#A86B7D"

export default function UnfoldLandingPage() {
  return (
    <div className="min-h-screen bg-[#FAEBD7]">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Wavy lines pattern */}
        <svg className="absolute top-0 right-0 w-full h-64 opacity-10" viewBox="0 0 1440 320">
          <path fill="none" stroke="#CC8899" strokeWidth="2" d="M0,160 C320,300 420,50 740,160 C1060,270 1120,40 1440,160" />
          <path fill="none" stroke="#CC8899" strokeWidth="2" d="M0,200 C320,340 420,90 740,200 C1060,310 1120,80 1440,200" />
          <path fill="none" stroke="#CC8899" strokeWidth="2" d="M0,240 C320,380 420,130 740,240 C1060,350 1120,120 1440,240" />
        </svg>
        {/* Large decorative circle */}
        <div className="absolute -right-32 top-1/4 w-96 h-96 rounded-full bg-[#CC8899]/10" />
        <div className="absolute -left-16 bottom-1/4 w-64 h-64 rounded-full bg-[#CC8899]/5" />
      </div>

      <Navbar />
      <HeroSection />
      <SmartConnectorDemo />
      <MentorsSection />
      <FeaturesGrid />
      <SkillsMapSection />
      <FAQSection />
      <JoinSection />
      <Footer />
    </div>
  )
}

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <nav className="sticky top-0 z-50 bg-[#FAEBD7]/95 backdrop-blur-sm border-b border-[#CC8899]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#CC8899] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#FAEBD7]" />
            </div>
            <span className="font-serif text-2xl font-semibold text-[#CC8899]">UNFOLD</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {["Mentors", "Features", "Skills Map", "Demo", "Join"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-gray-600 hover:text-[#CC8899] transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="bg-[#CC8899] text-[#FAEBD7] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#A86B7D] transition-colors shadow-sm">
              Start Free Chat
            </button>
          </div>
          
          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-[#CC8899] transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-0.5 w-full bg-[#CC8899] transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-[#CC8899] transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#CC8899]/20">
            {["Mentors", "Features", "Skills Map", "Demo", "Join"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="block py-2 text-gray-600 hover:text-[#CC8899]"
              >
                {item}
              </a>
            ))}
            <button className="mt-4 w-full bg-[#CC8899] text-[#FAEBD7] px-5 py-2 rounded-full text-sm font-medium">
              Start Free Chat
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content Side */}
          <div className="relative z-10">
            {/* Sparkle decorations */}
            <div className="absolute -top-8 -left-4">
              <Star className="w-6 h-6 text-[#CC8899]/40 fill-[#CC8899]/20" />
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-800 leading-tight">
              The social lift is broken.{" "}
              <span className="text-[#CC8899]">We&apos;re building a ladder.</span>
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
              Unfold — это личный ИИ-наставник для тех, кто готов работать, но не знает правил игры. 
              Научись навыкам, которым не учат в школе, и забери свою возможность.
            </p>
            
            <div className="mt-8 p-4 bg-[#CC8899]/10 rounded-2xl border border-[#CC8899]/20 inline-block">
              <p className="text-[#A86B7D] font-medium">
                Soft skills determine <span className="text-2xl font-bold text-[#CC8899]">80%</span> of career success.
                <br />
                <span className="text-gray-600">We give them to you for <span className="font-bold text-[#CC8899]">$0</span>.</span>
              </p>
            </div>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-[#CC8899] text-[#FAEBD7] px-8 py-3 rounded-full font-medium hover:bg-[#A86B7D] transition-all shadow-lg hover:shadow-xl flex items-center gap-2">
                Get the Edge
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="border-2 border-[#CC8899] text-[#CC8899] px-8 py-3 rounded-full font-medium hover:bg-[#CC8899]/10 transition-colors">
                Watch Impact Demo
              </button>
            </div>
          </div>
          
          {/* Image Side */}
          <div className="relative">
            {/* Decorative circles */}
            <div className="absolute -z-10 -top-8 -right-8 w-72 h-72 rounded-full bg-[#CC8899]/20 blur-3xl" />
            <div className="absolute -z-10 -bottom-8 -left-8 w-48 h-48 rounded-full bg-[#E8B4C4]/30 blur-2xl" />
            
            {/* Main visual card */}
            <div className="relative bg-gradient-to-br from-[#CC8899] to-[#A86B7D] rounded-3xl p-8 shadow-2xl">
              <div className="absolute top-4 right-4">
                <Sparkles className="w-8 h-8 text-[#FAEBD7]/60" />
              </div>
              
              {/* Stylized ladder illustration */}
              <div className="relative h-64 md:h-80 flex items-center justify-center">
                <div className="relative">
                  {/* Ladder rungs */}
                  <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className="w-1 h-8 bg-[#FAEBD7]/80 rounded-full" />
                        <div className={`h-2 rounded-full bg-[#FAEBD7] transition-all ${i === 5 ? 'w-32' : i === 4 ? 'w-28' : i === 3 ? 'w-24' : i === 2 ? 'w-20' : 'w-16'}`} />
                        <div className="w-1 h-8 bg-[#FAEBD7]/80 rounded-full" />
                      </div>
                    ))}
                  </div>
                  
                  {/* Glow at top */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="w-16 h-16 rounded-full bg-[#FAEBD7] blur-xl opacity-80" />
                    <Star className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-[#CC8899] fill-[#CC8899]" />
                  </div>
                </div>
                
                {/* Floating person silhouette */}
                <div className="absolute bottom-4 right-8">
                  <div className="w-12 h-12 rounded-full bg-[#FAEBD7] flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#CC8899]" />
                  </div>
                </div>
              </div>
              
              <p className="text-[#FAEBD7] text-center font-serif text-xl mt-4">
                Your potential awaits
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SmartConnectorDemo() {
  return (
    <section id="demo" className="py-16 md:py-24 bg-gradient-to-b from-[#FAEBD7] to-[#F5E6D3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#CC8899]/10 text-[#CC8899] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <MessageSquare className="w-4 h-4" />
            Smart Connector
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800">
            Bridge the Communication Gap
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Translates uncertainty into confident professionalism. Choose Formal, Friendly, or Assertive tones.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Street Talk Card */}
          <div className="bg-[#CC8899] rounded-3xl p-8 shadow-xl transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-[#FAEBD7]/60" />
              <span className="text-[#FAEBD7]/80 text-sm font-medium uppercase tracking-wide">Before</span>
            </div>
            <p className="text-[#FAEBD7] text-xl md:text-2xl font-serif leading-relaxed">
              &ldquo;Я хз как просить выходной, вдруг уволят&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-2 text-[#FAEBD7]/60 text-sm">
              <span className="w-2 h-2 rounded-full bg-[#FAEBD7]/40" />
              Uncertain, informal
            </div>
          </div>
          
          {/* Professional Response Card */}
          <div className="bg-[#FAEBD7] border-2 border-[#CC8899] rounded-3xl p-8 shadow-xl transform hover:scale-[1.02] transition-transform">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-[#CC8899]" />
              <span className="text-[#CC8899] text-sm font-medium uppercase tracking-wide">After</span>
            </div>
            <p className="text-gray-800 text-xl md:text-2xl font-serif leading-relaxed">
              &ldquo;К сожалению, по личным обстоятельствам я не смогу присутствовать завтра. Готов отработать эти часы в субботу. Прошу прощения за неудобства.&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-2 text-[#CC8899] text-sm">
              <Check className="w-4 h-4" />
              Professional, confident
            </div>
          </div>
        </div>
        
        {/* Tone selector */}
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          {["Formal", "Friendly", "Assertive"].map((tone, i) => (
            <button 
              key={tone}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                i === 0 
                  ? 'bg-[#CC8899] text-[#FAEBD7] shadow-md' 
                  : 'bg-[#CC8899]/10 text-[#CC8899] hover:bg-[#CC8899]/20'
              }`}
            >
              {tone}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function MentorsSection() {
  const mentors = [
    {
      name: "Kristina",
      role: "Мастер ситуаций",
      description: "Expert in navigating workplace dynamics and conflict resolution",
      specialty: "Interview Prep"
    },
    {
      name: "Malik",
      role: "Культурный переводчик",
      description: "Bridges cultural gaps and professional communication styles",
      specialty: "Cultural Translation"
    },
    {
      name: "Assel",
      role: "Career Navigator",
      description: "Guides through job searching and opportunity identification",
      specialty: "Opportunity Radar"
    }
  ]
  
  return (
    <section id="mentors" className="py-16 md:py-24 bg-[#FAEBD7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Main visual */}
          <div className="relative">
            <div className="bg-[#CC8899]/10 rounded-3xl p-8 md:p-12">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800 mb-4">
                Meet your{" "}
                <span className="text-[#CC8899]">sweet mentors</span>
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Diverse AI personalities specialized in cultural translation and interview preparation. 
                Each mentor brings unique expertise to help you navigate professional challenges.
              </p>
              
              {/* Large mentor illustration */}
              <div className="mt-8 relative">
                <div className="w-full h-64 md:h-80 bg-gradient-to-br from-[#CC8899]/20 to-[#E8B4C4]/20 rounded-2xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto rounded-full bg-[#CC8899] flex items-center justify-center mb-4">
                      <Users className="w-12 h-12 text-[#FAEBD7]" />
                    </div>
                    <p className="text-[#CC8899] font-serif text-lg">AI-Powered Guidance</p>
                  </div>
                </div>
                {/* Decorative sparkles */}
                <Star className="absolute top-4 right-4 w-6 h-6 text-[#CC8899]/40 fill-[#CC8899]/20" />
                <Star className="absolute bottom-8 left-4 w-4 h-4 text-[#CC8899]/40 fill-[#CC8899]/20" />
              </div>
            </div>
          </div>
          
          {/* Right - Mentor cards */}
          <div className="space-y-4">
            {mentors.map((mentor, index) => (
              <div 
                key={mentor.name}
                className="bg-[#CC8899]/10 hover:bg-[#CC8899]/15 rounded-2xl p-6 transition-all cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#CC8899] flex items-center justify-center shrink-0">
                    <span className="text-[#FAEBD7] font-serif text-xl font-semibold">
                      {mentor.name[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-serif text-xl font-semibold text-gray-800">
                          {mentor.name}
                        </h3>
                        <p className="text-[#CC8899] text-sm font-medium">{mentor.role}</p>
                      </div>
                      <span className="bg-[#CC8899] text-[#FAEBD7] text-xs px-3 py-1 rounded-full">
                        {mentor.specialty}
                      </span>
                    </div>
                    <p className="mt-2 text-gray-600 text-sm">{mentor.description}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-[#CC8899] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Start chatting</span>
                  <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturesGrid() {
  const features = [
    {
      icon: MessageSquare,
      title: "Smart Connector",
      description: "Bridge the communication gap with instant tone translation"
    },
    {
      icon: Target,
      title: "Situation Simulator",
      description: "Fail here, so you won't fail there. Practice interviews without fear."
    },
    {
      icon: Globe,
      title: "Opportunity Radar",
      description: "Turn hobbies into income with curated grants and free courses"
    },
    {
      icon: FileText,
      title: "Resume Builder",
      description: "Transform 'helped neighbor with repairs' into 'building maintenance experience'"
    },
    {
      icon: Briefcase,
      title: "Real-world Scenarios",
      description: "Real-life Kazakhstan case studies for practical learning"
    },
    {
      icon: Users,
      title: "Community Access",
      description: "Connect with peers on the same journey. Coming soon."
    }
  ]
  
  return (
    <section id="features" className="py-16 md:py-24 bg-[#CC8899]/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800">
            What we have done{" "}
            <span className="text-[#CC8899]">together</span>
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A complete toolkit for professional development and career advancement
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="bg-[#FAEBD7] rounded-2xl p-6 border border-[#CC8899]/20 hover:border-[#CC8899]/40 hover:shadow-lg transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#CC8899]/10 flex items-center justify-center mb-4 group-hover:bg-[#CC8899]/20 transition-colors">
                <feature.icon className="w-6 h-6 text-[#CC8899]" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
              {feature.title === "Community Access" && (
                <span className="inline-block mt-3 text-xs bg-[#CC8899]/20 text-[#CC8899] px-3 py-1 rounded-full">
                  Coming Soon
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsMapSection() {
  const levels = [
    {
      level: 1,
      title: "The First Contact",
      description: "Write a professional email that opens doors",
      skills: ["Email etiquette", "Formal greetings", "Clear communication"]
    },
    {
      level: 2,
      title: "Conflict Solver",
      description: "Resolve workplace disputes with confidence",
      skills: ["Active listening", "De-escalation", "Win-win solutions"]
    },
    {
      level: 3,
      title: "The Negotiator",
      description: "Master the art of discussing salary and raises",
      skills: ["Value articulation", "Market research", "Confident delivery"]
    }
  ]
  
  return (
    <section id="skills-map" className="py-16 md:py-24 bg-[#FAEBD7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-[#CC8899]/10 text-[#CC8899] px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 fill-[#CC8899]" />
            Skills Map & Gamification
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800">
            Your Journey to{" "}
            <span className="text-[#CC8899]">Professional Mastery</span>
          </h2>
        </div>
        
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#CC8899]/20 via-[#CC8899] to-[#CC8899]/20" />
          
          <div className="space-y-8">
            {levels.map((level, index) => (
              <div key={level.level} className="relative flex gap-6 md:gap-8">
                {/* Level indicator */}
                <div className="relative z-10 shrink-0">
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-[#CC8899] flex items-center justify-center shadow-lg">
                    <div className="text-center">
                      <span className="text-[#FAEBD7]/80 text-xs">LEVEL</span>
                      <p className="text-[#FAEBD7] font-serif text-2xl md:text-3xl font-bold">{level.level}</p>
                    </div>
                  </div>
                  {/* Sparkle */}
                  <Star className="absolute -top-2 -right-2 w-6 h-6 text-[#CC8899] fill-[#E8B4C4]" />
                </div>
                
                {/* Content card */}
                <div className="flex-1 bg-white rounded-2xl p-6 border border-[#CC8899]/20 shadow-sm">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-gray-800">
                    {level.title}
                  </h3>
                  <p className="mt-2 text-gray-600">{level.description}</p>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    {level.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="bg-[#CC8899]/10 text-[#A86B7D] text-xs px-3 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* Progress indicator */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{index === 0 ? "In Progress" : "Locked"}</span>
                    </div>
                    <div className="h-2 bg-[#CC8899]/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-[#CC8899] rounded-full transition-all ${
                          index === 0 ? 'w-1/3' : 'w-0'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  
  const faqs = [
    {
      question: "How can I access Unfold for free?",
      answer: "Unfold is completely free for all underserved youth in Central Asia. Simply create an account and start chatting with your AI mentor immediately. No credit card required, no hidden fees."
    },
    {
      question: "How does the Simulation work?",
      answer: "Our Situation Simulator creates realistic workplace scenarios where you can practice difficult conversations, interviews, and negotiations. You'll receive instant feedback on your tone, confidence level, and word choice."
    },
    {
      question: "What documents are checked for jobs?",
      answer: "Our Resume Builder helps you format your CV according to local and international standards. We also guide you through preparing employment documents, certificates, and portfolio materials commonly requested by employers."
    },
    {
      question: "Where and when are the masterclasses?",
      answer: "Masterclasses are delivered directly through our platform, accessible 24/7. New sessions are added weekly, and you can revisit any content at your own pace."
    },
    {
      question: "Can I learn in this as part of a group?",
      answer: "Yes! Community features are coming soon. You'll be able to form study groups, participate in group challenges, and learn alongside peers on the same journey."
    }
  ]
  
  return (
    <section className="py-16 md:py-24 bg-[#CC8899]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-[#FAEBD7]">
            Frequently baked questions
          </h2>
          <p className="mt-4 text-[#FAEBD7]/80">
            Everything you need to know about getting started
          </p>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-[#FAEBD7] rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left"
              >
                <span className="font-medium text-gray-800 pr-4">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-[#CC8899] shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function JoinSection() {
  return (
    <section id="join" className="py-16 md:py-24 bg-[#FAEBD7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#CC8899]/10 to-[#E8B4C4]/10 rounded-3xl p-8 md:p-12 border border-[#CC8899]/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800">
                Join the{" "}
                <span className="text-[#CC8899]">social ladder</span>
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Join thousands of young leaders leveling up across Central Asia. 
                Your journey to professional success starts with a single step.
              </p>
              
              {/* Stats */}
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="font-serif text-2xl font-bold text-[#CC8899]">5K+</p>
                  <p className="text-xs text-gray-500">Active Users</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-2xl font-bold text-[#CC8899]">12</p>
                  <p className="text-xs text-gray-500">Countries</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-2xl font-bold text-[#CC8899]">89%</p>
                  <p className="text-xs text-gray-500">Success Rate</p>
                </div>
              </div>
            </div>
            
            {/* Form */}
            <div className="bg-[#FAEBD7] rounded-2xl p-6 border border-[#CC8899]/20 shadow-lg">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input 
                    type="text"
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Goal</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white text-gray-600">
                    <option>Get my first job</option>
                    <option>Improve communication skills</option>
                    <option>Negotiate better salary</option>
                    <option>Career change</option>
                    <option>Build professional network</option>
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#CC8899] text-[#FAEBD7] py-3 rounded-xl font-medium hover:bg-[#A86B7D] transition-colors shadow-md flex items-center justify-center gap-2"
                >
                  Begin Your Climb
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-12 bg-[#FAEBD7] border-t border-[#CC8899]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#CC8899] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#FAEBD7]" />
            </div>
            <div>
              <span className="font-serif text-xl font-semibold text-[#CC8899]">UNFOLD</span>
              <p className="text-xs text-gray-500">Equality + Level Up = EquiLevel</p>
            </div>
          </div>
          
          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {["About", "Mentors", "Features", "FAQ", "Contact"].map((link) => (
              <a key={link} href="#" className="text-gray-600 hover:text-[#CC8899] transition-colors">
                {link}
              </a>
            ))}
          </div>
          
          {/* Social links placeholder */}
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-[#CC8899]/10 flex items-center justify-center hover:bg-[#CC8899]/20 transition-colors cursor-pointer">
              <span className="text-[#CC8899] text-xs">IN</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#CC8899]/10 flex items-center justify-center hover:bg-[#CC8899]/20 transition-colors cursor-pointer">
              <span className="text-[#CC8899] text-xs">TG</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#CC8899]/10 flex items-center justify-center hover:bg-[#CC8899]/20 transition-colors cursor-pointer">
              <span className="text-[#CC8899] text-xs">IG</span>
            </div>
          </div>
        </div>
        
        {/* Decorative line elements */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-0.5 h-8 bg-[#CC8899]/20" />
          <div className="w-0.5 h-8 bg-[#CC8899]/20" />
        </div>
        
        <p className="mt-6 text-center text-xs text-gray-500">
          © 2025 Unfold (formerly AI LevelUp Mentor). Empowering underserved youth across Central Asia.
        </p>
      </div>
    </footer>
  )
}
