import React from 'react';
import { 
  Monitor, 
  Smartphone, 
  TrendingUp, 
  MessageSquare, 
  Users, 
  Palette,
  Mail,
  Video,
  Search,
  Megaphone,
  Star,
  Briefcase,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const serviceCategories = [
    {
      title: "Digital Solutions",
      description: "Cutting-edge digital experiences that drive results",
      gradient: "from-blue-500 to-cyan-500",
      headerImage: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      services: [
        {
          name: "Web Designing",
          description: "Stunning, responsive websites that convert visitors into customers",
          icon: Monitor,
          image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "App Development", 
          description: "Custom mobile applications for iOS and Android platforms",
          icon: Smartphone,
          image: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Digital Media",
          description: "Rich multimedia content that engages and inspires",
          icon: Video,
          image: "https://images.pexels.com/photos/3584994/pexels-photo-3584994.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        }
      ]
    },
    {
      title: "Marketing & Advertising",
      description: "Data-driven strategies that maximize your ROI",
      gradient: "from-purple-500 to-pink-500",
      headerImage: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      services: [
        {
          name: "Digital Marketing",
          description: "Comprehensive online marketing strategies for growth",
          icon: TrendingUp,
          image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "PPC Advertising",
          description: "Targeted pay-per-click campaigns that deliver results",
          icon: Search,
          image: "https://images.pexels.com/photos/270637/pexels-photo-270637.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Google Ad Campaigns",
          description: "Strategic Google Ads management for maximum visibility",
          icon: Search,
          image: "https://images.pexels.com/photos/39284/macbook-apple-imac-computer-39284.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "YouTube Ad Campaigns",
          description: "Engaging video advertising that reaches your audience",
          icon: Video,
          image: "https://images.pexels.com/photos/4491461/pexels-photo-4491461.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        }
      ]
    },
    {
      title: "Brand & Communication",
      description: "Building powerful brands and meaningful connections",
      gradient: "from-emerald-500 to-teal-500",
      headerImage: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      services: [
        {
          name: "Public Relations",
          description: "Strategic PR campaigns that enhance your reputation",
          icon: Megaphone,
          image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Personal Branding",
          description: "Crafting authentic personal brands that stand out",
          icon: Star,
          image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Business Communication", 
          description: "Professional communication strategies for growth",
          icon: MessageSquare,
          image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Consultancy",
          description: "Expert guidance to accelerate your business success",
          icon: Briefcase,
          image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        }
      ]
    },
    {
      title: "Creative Services",
      description: "Visual storytelling that captivates your audience",
      gradient: "from-orange-500 to-red-500",
      headerImage: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      services: [
        {
          name: "Graphic Designing",
          description: "Eye-catching designs that communicate your message",
          icon: Palette,
          image: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Content Creation",
          description: "Compelling content that drives engagement and conversions",
          icon: MessageSquare,
          image: "https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        }
      ]
    },
    {
      title: "Social & Email Marketing",
      description: "Direct engagement strategies that build loyalty",
      gradient: "from-indigo-500 to-purple-500",
      headerImage: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      services: [
        {
          name: "Social Media Management",
          description: "Complete social media strategy and execution",
          icon: Users,
          image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Email Marketing",
          description: "Personalized email campaigns that convert",
          icon: Mail,
          image: "https://images.pexels.com/photos/4439901/pexels-photo-4439901.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        },
        {
          name: "Magazine Exposure",
          description: "Premium publication placements for credibility",
          icon: Star,
          image: "https://images.pexels.com/photos/518543/pexels-photo-518543.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2"
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-teal-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Empowering businesses with comprehensive digital solutions that drive growth, 
              enhance brand presence, and deliver exceptional results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Get Started Today
                <ArrowRight size={20} />
              </button>
              <Link  to="/portfolio" className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-16">
          {serviceCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="group">
              {/* Category Header */}
              <div className="text-center mb-12">
                {/* Header Image */}
                <div className="relative mb-8 mx-auto max-w-4xl">
                  <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={category.headerImage} 
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-80`}></div>
                    <div className="absolute inset-0 bg-black/20"></div>
                    
                    {/* Overlay Content */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-white">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                          {category.title}
                        </h2>
                        <p className="text-lg md:text-xl opacity-90 max-w-2xl px-4 drop-shadow-md">
                          {category.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
              </div>

              {/* Services Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.services.map((service, serviceIndex) => (
                  <div 
                    key={serviceIndex}
                    className="group/card relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
                  >
                    {/* Service Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name}
                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-60`}></div>
                      <div className="absolute inset-0 bg-black/20"></div>
                      
                      {/* Service Icon Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover/card:scale-110 transition-transform duration-300">
                          <service.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.gradient} opacity-0 group-hover/card:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                    
                    {/* Content */}
                    <div className="relative z-10 p-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover/card:text-gray-800">
                        {service.name}
                      </h3>
                      
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {service.description}
                      </p>
                      
                      <div className="flex items-center text-sm font-semibold text-gray-400 group-hover/card:text-gray-600 transition-colors duration-300">
                        <CheckCircle size={16} className="mr-2" />
                        Professional Service
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 z-20">
                      <ArrowRight size={20} className="text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10">
              Let's discuss how our comprehensive services can accelerate your growth 
              and help you achieve your business objectives.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Start Your Project
                <ArrowRight size={20} />
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:border-white/50 hover:bg-white/10 transition-all duration-300">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info */}

    </div>
  );
};

export default Services;