import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Target, 
  Eye, 
  Smartphone, 
  Globe, 
  Megaphone, 
  Palette, 
  TrendingUp,
  Mail,
  Play,
  Star,
  ArrowRight,
  CheckCircle,
  Award,
  Calendar,
  Briefcase,
  Heart,
  Zap,
  Shield,
  Lightbulb,
  Rocket,
  Crown,
  Building,
  Monitor,
  Code,
  PenTool,
  Camera,
  MessageCircle,
  BarChart,
  MousePointer,
  Sparkles,
  ChevronDown,
  Quote,
  MapPin,
  Phone,
  Send
} from 'lucide-react';

const AboutPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState({});
  const [activeTab, setActiveTab] = useState('mission');
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const observerRef = useRef();

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach(el => observerRef.current?.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const achievements = [
    { number: "500+", label: "Projects Completed", icon: <Briefcase className="w-8 h-8" />, color: "from-blue-500 to-blue-600" },
    { number: "150+", label: "Happy Clients", icon: <Users className="w-8 h-8" />, color: "from-purple-500 to-purple-600" },
    { number: "5+", label: "Years Experience", icon: <Calendar className="w-8 h-8" />, color: "from-green-500 to-green-600" },
    { number: "98%", label: "Client Satisfaction", icon: <Award className="w-8 h-8" />, color: "from-orange-500 to-orange-600" }
  ];

  const leaders = [
    { 
      name: "Sarah Johnson", 
      position: "Chief Executive Officer", 
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400", 
      icon: <Crown className="w-6 h-6" />, 
      gradient: "from-pink-500 to-rose-500",
      bio: "Visionary leader with 8+ years in digital transformation and strategic growth."
    },
    { 
      name: "Michael Chen", 
      position: "Chairman", 
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400", 
      icon: <Building className="w-6 h-6" />, 
      gradient: "from-blue-500 to-indigo-500",
      bio: "Strategic advisor with extensive experience in scaling creative agencies globally."
    },
    { 
      name: "Emma Rodriguez", 
      position: "Creative Director", 
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400", 
      icon: <Palette className="w-6 h-6" />, 
      gradient: "from-purple-500 to-violet-500",
      bio: "Creative genius behind award-winning campaigns with expertise in brand storytelling."
    }
  ];

  const services = [
    { icon: <Globe className="w-8 h-8" />, title: "Digital Marketing", desc: "Complete digital presence optimization" },
    { icon: <Monitor className="w-8 h-8" />, title: "Web Development", desc: "Stunning, responsive websites & apps" },
    { icon: <PenTool className="w-8 h-8" />, title: "Branding & Design", desc: "Visual identity that captures essence" },
    { icon: <Camera className="w-8 h-8" />, title: "Content Creation", desc: "Engaging visuals and copy" },
    { icon: <MessageCircle className="w-8 h-8" />, title: "Social Media", desc: "Community building and engagement" },
    { icon: <BarChart className="w-8 h-8" />, title: "Analytics & PR", desc: "Data-driven insights and outreach" }
  ];

  const missionPoints = [
    { icon: <Heart className="w-6 h-6" />, text: "Treat your business like our own", color: "bg-red-500" },
    { icon: <Shield className="w-6 h-6" />, text: "Honest work & strong relationships", color: "bg-blue-500" },
    { icon: <Zap className="w-6 h-6" />, text: "Smart, cost-effective solutions", color: "bg-yellow-500" },
    { icon: <TrendingUp className="w-6 h-6" />, text: "Real, measurable growth", color: "bg-green-500" }
  ];

  const visionPoints = [
    { icon: <Rocket className="w-6 h-6" />, text: "Empower brands of all sizes", color: "bg-purple-500" },
    { icon: <Lightbulb className="w-6 h-6" />, text: "Fresh creativity + practical strategies", color: "bg-orange-500" },
    { icon: <Star className="w-6 h-6" />, text: "Everything under one creative roof", color: "bg-indigo-500" },
    { icon: <CheckCircle className="w-6 h-6" />, text: "No fluff, just powerful results", color: "bg-teal-500" }
  ];

  const testimonials = [
    { 
      name: "Rajesh Sharma", 
      company: "Tech Innovators", 
      text: "Fusion Craft transformed our digital presence completely. ROI increased by 300% in just 6 months!",
      location: "Mumbai, India"
    },
    { 
      name: "Sophie Martin", 
      company: "EcoFashion Paris", 
      text: "Their creative approach and dedication made our international expansion seamless and successful.",
      location: "Paris, France"
    },
    { 
      name: "James Wilson", 
      company: "HealthTech Solutions", 
      text: "Professional, innovative, and results-driven. They truly treat your business like their own.",
      location: "New York, USA"
    }
  ];

  const AnimatedCounter = ({ end, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
      if (!started) return;
      
      const startTime = Date.now();
      const endTime = startTime + duration;

      const timer = setInterval(() => {
        const now = Date.now();
        const remaining = Math.max(endTime - now, 0);
        const progress = 1 - remaining / duration;

        if (remaining === 0) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.round(end * progress));
        }
      }, 16);

      return () => clearInterval(timer);
    }, [started, end, duration]);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
          }
        },
        { threshold: 0.5 }
      );

      const element = document.getElementById(`counter-${end}`);
      if (element) observer.observe(element);

      return () => observer.disconnect();
    }, [end, started]);

    return <span id={`counter-${end}`}>{count}</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50/30 overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ transform: `translateY(${scrollY * 0.1}px)` }}></div>
        <div className="absolute top-1/2 -left-60 w-80 h-80 bg-gradient-to-br from-pink-400/10 to-orange-400/10 rounded-full blur-3xl" style={{ transform: `translateY(${scrollY * -0.1}px)` }}></div>
        <div className="absolute bottom-0 right-1/4 w-60 h-60 bg-gradient-to-br from-green-400/10 to-blue-400/10 rounded-full blur-3xl" style={{ transform: `translateY(${scrollY * 0.05}px)` }}></div>
        
        {/* Floating Geometric Shapes */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-blue-400/20 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-60 right-32 w-6 h-6 bg-purple-400/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/3 w-3 h-3 bg-pink-400/20 rounded-full animate-bounce" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200/50 rounded-full mb-8 group hover:shadow-lg transition-all duration-500">
            <Sparkles className="w-5 h-5 text-blue-600 mr-2 group-hover:animate-spin" />
            <span className="text-sm font-semibold text-gray-700">Your Creative Growth Partner</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-8 leading-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
              Fusion Craft
            </span>
            <br />
            <span className="text-gray-800">Multimedia</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            We're a creative and budget-friendly digital agency that helps businesses grow through 
            <span className="font-semibold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text"> smart marketing</span>, 
            <span className="font-semibold text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text"> stunning design</span>, and 
            <span className="font-semibold text-transparent bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text"> powerful online presence</span>.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {['Digital Marketing', 'Web Development', 'Branding', 'Social Media', 'Google Ads', 'PR & Content'].map((service, index) => (
              <div key={index} className="px-6 py-3 bg-white/80 backdrop-blur-sm border border-gray-200/50 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                <span className="text-gray-700 font-medium">{service}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center">
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>
            <button className="group px-8 py-4 bg-white/90 backdrop-blur-sm text-gray-700 font-semibold rounded-full border border-gray-200/50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              <span className="flex items-center">
                <Play className="mr-2 w-5 h-5" />
                Watch Our Story
              </span>
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400" />
        </div>
      </section>

      {/* Origin Story Section */}
      <section data-animate id="origin-story" className={`py-24 px-4 relative transition-all duration-1000 ${isVisible['origin-story'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              The <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Origin Story</span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From a spark of creativity in India to a global digital powerhouse. Discover how we're crafting the future of marketing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-3xl shadow-xl border border-white/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Beginning</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  It all started with a simple belief: every business deserves exceptional marketing without breaking the bank. 
                  From our roots in Pune, India, we've grown into a global creative force, serving clients from Mumbai to Paris.
                </p>
                <div className="flex items-center text-blue-600 font-semibold">
                  <MapPin className="w-5 h-5 mr-2" />
                  From Pune to Paris
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-3xl shadow-xl border border-white/50">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Philosophy</h3>
                <p className="text-gray-700 leading-relaxed">
                  We believe in honest work, strong relationships, and delivering real results without overcomplicating things. 
                  If you're looking for a team that treats your business like their own, we're here to help.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-2xl border border-gray-100">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl mb-6 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 shadow-xl hover:scale-110 transition-transform duration-300 cursor-pointer" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">Journey Highlights</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    Started with 2 passionate creators
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    Expanded to international markets
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    Built a team of creative experts
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    Delivered 500+ successful projects
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Mission & Vision */}
      <section data-animate id="mission-vision" className={`py-24 px-4 relative transition-all duration-1000 ${isVisible['mission-vision'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Purpose</span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
          </div>

          <div className="flex justify-center mb-8">
            <div className="flex bg-white rounded-full p-2 shadow-xl border border-gray-200">
              <button 
                onClick={() => setActiveTab('mission')}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === 'mission' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                🎯 Mission
              </button>
              <button 
                onClick={() => setActiveTab('vision')}
                className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === 'vision' 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-purple-600'
                }`}
              >
                🌟 Vision
              </button>
            </div>
          </div>

          <div className="relative min-h-[400px]">
            {activeTab === 'mission' && (
              <div className="absolute inset-0 animate-fadeIn">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                    🎯 Our Mission
                  </h3>
                  <blockquote className="text-xl md:text-2xl text-gray-700 text-center mb-12 italic font-medium leading-relaxed">
                    "To be the creative growth partner that treats your business like our own—delivering smart, 
                    cost-effective marketing, design, and strategy solutions that drive real, measurable growth."
                  </blockquote>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {missionPoints.map((point, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <div className={`w-12 h-12 ${point.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                          {point.icon}
                        </div>
                        <p className="text-gray-700 font-medium leading-relaxed">{point.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="absolute inset-0 animate-fadeIn">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
                    🌟 Our Vision
                  </h3>
                  <blockquote className="text-xl md:text-2xl text-gray-700 text-center mb-12 italic font-medium leading-relaxed">
                    "To empower brands of all sizes to shine under one creative roof—by combining fresh creativity 
                    with practical strategies to deliver powerful results, without fluff or overcharging."
                  </blockquote>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {visionPoints.map((point, index) => (
                      <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <div className={`w-12 h-12 ${point.color} rounded-full flex items-center justify-center text-white flex-shrink-0`}>
                          {point.icon}
                        </div>
                        <p className="text-gray-700 font-medium leading-relaxed">{point.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section data-animate id="achievements" className={`py-24 px-4 bg-gradient-to-br from-gray-50 to-blue-50/30 transition-all duration-1000 ${isVisible['achievements'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Impact</span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Numbers that tell our story of growth, dedication, and client success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="group bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-500">
                <div className={`w-20 h-20 bg-gradient-to-br ${achievement.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                  {achievement.icon}
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-gray-900 mb-2">
                    <AnimatedCounter end={parseInt(achievement.number)} />
                    {achievement.number.includes('+') && '+'}
                    {achievement.number.includes('%') && '%'}
                  </div>
                  <p className="text-gray-600 font-semibold">{achievement.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section data-animate id="global-reach" className={`py-24 px-4 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative transition-all duration-1000 ${isVisible['global-reach'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Global <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Collaborations</span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto rounded-full mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From Pune to Paris, our digital footprint knows no bounds. Celebrating our global partnerships and diverse success stories.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl overflow-hidden mb-6">
  <video
    src="https://videos.pexels.com/video-files/7602132/7602132-hd_1080_1920_30fps.mp4"
    autoPlay
    loop
    muted
    playsInline
    className="w-full h-full object-cover"
  />
</div>

                <h3 className="text-2xl font-bold text-white mb-4">Worldwide Presence</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">India</span>
                    <span className="text-blue-400 font-semibold">Primary Hub</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">France</span>
                    <span className="text-purple-400 font-semibold">European Market</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">USA</span>
                    <span className="text-pink-400 font-semibold">North America</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">UAE</span>
                    <span className="text-orange-400 font-semibold">Middle East</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Success Across Continents</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-lg font-semibold text-blue-300">Tech Startup - Mumbai</h4>
                      <p className="text-gray-300">300% ROI increase through integrated digital campaigns</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-lg font-semibold text-purple-300">Fashion Brand - Paris</h4>
                      <p className="text-gray-300">Successful international market expansion strategy</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-3 h-3 bg-pink-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-lg font-semibold text-pink-300">HealthTech - New York</h4>
                      <p className="text-gray-300">Complete brand transformation and digital presence</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-3xl p-8">
                <h3 className="text-2xl font-bold text-white mb-4">Cross-Border Creativity</h3>
                <p className="text-gray-300 leading-relaxed">
                  Our diverse global experience allows us to understand different market dynamics, cultural nuances, 
                  and consumer behaviors - creating campaigns that resonate locally while thinking globally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section data-animate id="testimonials" className={`py-24 px-4 relative transition-all duration-1000 ${isVisible['testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Client <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Transforming visions into reality. Here's how we've elevated brands through innovative digital strategies.
            </p>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 md:p-12 shadow-2xl border border-gray-100 min-h-[300px]">
              <div className="flex items-start justify-between mb-8">
                <Quote className="w-12 h-12 text-blue-500 flex-shrink-0" />
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentTestimonial ? 'bg-blue-500 scale-125' : 'bg-gray-300 hover:bg-blue-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-500 ${
                      index === currentTestimonial 
                        ? 'opacity-100 translate-x-0' 
                        : 'opacity-0 translate-x-full absolute inset-0'
                    }`}
                  >
                    <blockquote className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed mb-8 italic">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-lg font-bold text-gray-900">{testimonial.name}</div>
                        <div className="text-blue-600 font-semibold">{testimonial.company}</div>
                      </div>
                      <div className="flex items-center text-gray-500">
                        <MapPin className="w-4 h-4 mr-1" />
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section data-animate id="leadership" className={`py-24 px-4 bg-gradient-to-br from-gray-50 to-purple-50/30 relative transition-all duration-1000 ${isVisible['leadership'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              Board of <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Directors</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Meet the visionary minds behind Fusion Craft Multimedia
            </p>
            <div className="w-24 h-1.5 mt-6 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {leaders.map((leader, index) => (
              <div key={index} className="group relative">
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:scale-105">
                  <div className="relative mb-6">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-purple-500 shadow-xl mx-auto relative">
                      <img 
                        src={leader.image}
                        alt={leader.name}
                        className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-br ${leader.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                    </div>
                    <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-gradient-to-br ${leader.gradient} rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      {leader.icon}
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                      {leader.name}
                    </h4>
                    <p className="text-purple-600 font-semibold mb-4">
                      {leader.position}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* Add CSS for custom animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin 20s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;