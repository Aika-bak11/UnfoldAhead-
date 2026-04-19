"use client"

import { useState, useEffect } from "react"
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
  Check,
  Instagram,
  Send,
  Menu,
  X
} from "lucide-react"

// Color constants
const ANTIQUE_WHITE = "#FAEBD7"
const PUCE = "#CC8899"
const PUCE_LIGHT = "#E8B4C4"
const PUCE_DARK = "#A86B7D"

// Web3Forms Access Key
const WEB3FORMS_KEY = "6341a3c0-4633-4378-a640-e44d892afc99"

interface UserData {
  name: string
  email: string
  goal: string
}

export default function UnfoldLandingPage() {
  const [isRegistered, setIsRegistered] = useState(false)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [showThankYou, setShowThankYou] = useState(false)

  // Chatbase integration - only loads after registration
  useEffect(() => {
    if (isRegistered) {
      // Inject Chatbase script only when user is registered
      const existingScript = document.getElementById("6LPyGo1al_JSHBKAjmyOK")
      if (!existingScript) {
        const script = document.createElement("script")
        script.src = "https://www.chatbase.co/embed.min.js"
        script.id = "6LPyGo1al_JSHBKAjmyOK"
        script.setAttribute("domain", "www.chatbase.co")
        script.defer = true
        document.body.appendChild(script)
      }
    }

    return () => {
      // Cleanup on unmount
      const script = document.getElementById("6LPyGo1al_JSHBKAjmyOK")
      if (script) {
        script.remove()
      }
    }
  }, [isRegistered])

  const handleRegistration = (data: UserData) => {
    setUserData(data)
    setShowThankYou(true)
    setTimeout(() => {
      setShowThankYou(false)
      setIsRegistered(true)
    }, 2000)
  }

  if (isRegistered && userData) {
    return <MentorDashboard userData={userData} onLogout={() => setIsRegistered(false)} />
  }

  return (
    <div className="min-h-screen bg-[#FAEBD7]">
      {/* Thank you notification */}
      {showThankYou && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] bg-[#CC8899] text-[#FAEBD7] px-6 py-3 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
          <Check className="w-5 h-5" />
          <span className="font-medium">Welcome to Unfold! Preparing your dashboard...</span>
        </div>
      )}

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
      <JoinSection onRegister={handleRegistration} />
      <Footer />
    </div>
  )
}

// ============== MENTOR DASHBOARD ==============
function MentorDashboard({ userData, onLogout }: { userData: UserData; onLogout: () => void }) {
  const [selectedMentor, setSelectedMentor] = useState<string | null>("Kristina")
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const mentors = [
    {
      name: "Kristina",
      role: "Situation Master",
      avatar: "K",
      specialty: "Interview Prep & Conflict Resolution"
    },
    {
      name: "Malik",
      role: "Cultural Translator",
      avatar: "M",
      specialty: "Professional Communication Styles"
    },
    {
      name: "Assel",
      role: "Career Navigator",
      avatar: "A",
      specialty: "Opportunity Radar & Job Search"
    }
  ]

  return (
    <div className="min-h-screen bg-[#FAEBD7] flex">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-[#CC8899] text-[#FAEBD7] p-2 rounded-full shadow-lg"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-72 bg-[#CC8899] p-6 flex flex-col
        transform transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-[#FAEBD7] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-[#CC8899]" />
          </div>
          <span className="font-serif text-2xl font-semibold text-[#FAEBD7]">UNFOLD</span>
        </div>

        {/* User info */}
        <div className="bg-[#FAEBD7]/10 rounded-2xl p-4 mb-6">
          <p className="text-[#FAEBD7] font-medium">{userData.name}</p>
          <p className="text-[#FAEBD7]/70 text-sm">{userData.email}</p>
          <span className="inline-block mt-2 text-xs bg-[#FAEBD7]/20 text-[#FAEBD7] px-3 py-1 rounded-full">
            {userData.goal}
          </span>
        </div>

        {/* Mentors list */}
        <div className="flex-1">
          <p className="text-[#FAEBD7]/60 text-xs uppercase tracking-wide mb-4">Your Mentors</p>
          <div className="space-y-3">
            {mentors.map((mentor) => (
              <button
                key={mentor.name}
                onClick={() => {
                  setSelectedMentor(mentor.name)
                  setSidebarOpen(false)
                }}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  selectedMentor === mentor.name
                    ? 'bg-[#FAEBD7] text-[#CC8899]'
                    : 'bg-[#FAEBD7]/10 text-[#FAEBD7] hover:bg-[#FAEBD7]/20'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-serif font-semibold ${
                  selectedMentor === mentor.name
                    ? 'bg-[#CC8899] text-[#FAEBD7]'
                    : 'bg-[#FAEBD7]/20 text-[#FAEBD7]'
                }`}>
                  {mentor.avatar}
                </div>
                <div className="text-left">
                  <p className="font-medium">{mentor.name}</p>
                  <p className={`text-xs ${selectedMentor === mentor.name ? 'text-[#CC8899]/70' : 'text-[#FAEBD7]/60'}`}>
                    {mentor.role}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="mt-6 w-full py-3 bg-[#FAEBD7]/10 text-[#FAEBD7] rounded-xl hover:bg-[#FAEBD7]/20 transition-colors text-sm"
        >
          Back to Home
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 lg:p-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome header */}
          <div className="bg-gradient-to-br from-[#CC8899]/10 to-[#E8B4C4]/10 rounded-3xl p-8 md:p-12 border border-[#CC8899]/20 mb-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-[#CC8899] flex items-center justify-center shrink-0">
                <Sparkles className="w-8 h-8 text-[#FAEBD7]" />
              </div>
              <div>
                <h1 className="font-serif text-3xl md:text-4xl font-semibold text-gray-800">
                  Welcome, <span className="text-[#CC8899]">{userData.name.split(' ')[0]}!</span>
                </h1>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  Your AI Mentors are ready to help. Click the <strong>chat bubble</strong> in the bottom-right corner to begin your first session with our mentors.
                </p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="bg-[#FAEBD7] rounded-xl p-4 text-center">
                <p className="font-serif text-2xl font-bold text-[#CC8899]">0</p>
                <p className="text-xs text-gray-500">Sessions Completed</p>
              </div>
              <div className="bg-[#FAEBD7] rounded-xl p-4 text-center">
                <p className="font-serif text-2xl font-bold text-[#CC8899]">1</p>
                <p className="text-xs text-gray-500">Current Level</p>
              </div>
              <div className="bg-[#FAEBD7] rounded-xl p-4 text-center">
                <p className="font-serif text-2xl font-bold text-[#CC8899]">3</p>
                <p className="text-xs text-gray-500">Mentors Available</p>
              </div>
            </div>
          </div>

          {/* Selected mentor info */}
          {selectedMentor && (
            <div className="bg-[#FAEBD7] rounded-2xl p-6 border border-[#CC8899]/20 shadow-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-[#CC8899] flex items-center justify-center text-2xl font-serif font-semibold text-[#FAEBD7]">
                  {mentors.find(m => m.name === selectedMentor)?.avatar}
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-gray-800">{selectedMentor}</h2>
                  <p className="text-[#CC8899]">{mentors.find(m => m.name === selectedMentor)?.role}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                <strong>Specialty:</strong> {mentors.find(m => m.name === selectedMentor)?.specialty}
              </p>
              <div className="bg-[#CC8899]/10 rounded-xl p-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {selectedMentor === "Kristina" && (
                    <>
                      Kristina specializes in preparing you for high-stakes situations like job interviews and workplace conflicts. 
                      She uses the &ldquo;Fail here, so you won&apos;t fail there&rdquo; philosophy to help you practice and improve.
                    </>
                  )}
                  {selectedMentor === "Malik" && (
                    <>
                      Malik bridges cultural gaps and helps you understand the unwritten rules of professional environments. 
                      He translates your casual communication into polished, professional language.
                    </>
                  )}
                  {selectedMentor === "Assel" && (
                    <>
                      Assel is your guide to finding opportunities. From scholarships to job openings, 
                      she helps you discover paths you never knew existed and turn your hobbies into income.
                    </>
                  )}
                </p>
              </div>

              {/* Chat prompt */}
              <div className="mt-6 p-4 bg-[#CC8899] rounded-xl text-[#FAEBD7] flex items-center gap-3">
                <MessageSquare className="w-6 h-6 shrink-0" />
                <p className="text-sm">
                  <strong>Ready to start?</strong> Click the chat bubble in the bottom-right corner to talk with {selectedMentor}!
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

// ============== LANDING PAGE COMPONENTS ==============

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
            <a 
              href="#join"
              className="bg-[#CC8899] text-[#FAEBD7] px-5 py-2 rounded-full text-sm font-medium hover:bg-[#A86B7D] transition-colors shadow-sm"
            >
              Start Free Chat
            </a>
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
            <a 
              href="#join"
              className="mt-4 block w-full bg-[#CC8899] text-[#FAEBD7] px-5 py-2 rounded-full text-sm font-medium text-center"
            >
              Start Free Chat
            </a>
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
              <a 
                href="#join"
                className="bg-[#CC8899] text-[#FAEBD7] px-8 py-3 rounded-full font-medium hover:bg-[#A86B7D] transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                Get the Edge
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href="#demo"
                className="border-2 border-[#CC8899] text-[#CC8899] px-8 py-3 rounded-full font-medium hover:bg-[#CC8899]/10 transition-colors"
              >
                Watch Impact Demo
              </a>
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

function JoinSection({ onRegister }: { onRegister: (data: UserData) => void }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    goal: "Get my first job"
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError("")

    try {
      // Submit to Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: formData.name,
          email: formData.email,
          goal: formData.goal,
          subject: `New Unfold Registration: ${formData.name}`,
          from_name: "Unfold Website"
        })
      })

      const result = await response.json()

      if (result.success) {
        onRegister(formData)
      } else {
        setError("Something went wrong. Please try again.")
      }
    } catch (err) {
      setError("Network error. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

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
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input 
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Goal</label>
                  <select 
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#CC8899]/30 focus:border-[#CC8899] focus:ring-2 focus:ring-[#CC8899]/20 outline-none transition-all bg-white text-gray-600"
                  >
                    <option>Get my first job</option>
                    <option>Improve communication skills</option>
                    <option>Negotiate better salary</option>
                    <option>Career change</option>
                    <option>Build professional network</option>
                  </select>
                </div>

                {error && (
                  <p className="text-red-500 text-sm">{error}</p>
                )}

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#CC8899] text-[#FAEBD7] py-3 rounded-xl font-medium hover:bg-[#A86B7D] transition-colors shadow-md flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#FAEBD7]/30 border-t-[#FAEBD7] rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Begin Your Climb
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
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
  const [showInstagramMenu, setShowInstagramMenu] = useState(false)

  const instagramHandles = [
    { handle: "@aivwers", url: "https://instagram.com/aivwers" },
    { handle: "@wirxesss", url: "https://instagram.com/wirxesss" },
    { handle: "@hahnnm_3", url: "https://instagram.com/hahnnm_3" }
  ]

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
          
          {/* Instagram only */}
          <div className="relative">
            <button
              onClick={() => setShowInstagramMenu(!showInstagramMenu)}
              className="w-10 h-10 rounded-full bg-[#CC8899]/10 flex items-center justify-center hover:bg-[#CC8899]/20 transition-colors"
            >
              <Instagram className="w-5 h-5 text-[#CC8899]" />
            </button>

            {/* Instagram dropdown menu */}
            {showInstagramMenu && (
              <div className="absolute bottom-12 right-0 bg-white rounded-xl shadow-lg border border-[#CC8899]/20 py-2 min-w-[160px]">
                <p className="px-4 py-1 text-xs text-gray-500 uppercase tracking-wide">Follow us</p>
                {instagramHandles.map((ig) => (
                  <a
                    key={ig.handle}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#CC8899]/10 hover:text-[#CC8899] transition-colors"
                  >
                    {ig.handle}
                  </a>
                ))}
              </div>
            )}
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
