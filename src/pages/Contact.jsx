import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  User, 
  MessageSquare,
  Building,
  CheckCircle,
  ArrowRight,
  Globe,
  Linkedin,
  Twitter,
  Instagram
} from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');

  const services = [
    'Web Designing',
    'App Development', 
    'Digital Media',
    'Digital Marketing',
    'PPC Advertising',
    'Google Ad Campaigns',
    'YouTube Ad Campaigns',
    'Public Relations',
    'Personal Branding',
    'Business Communication',
    'Consultancy',
    'Graphic Designing',
    'Content Creation',
    'Social Media Management',
    'Email Marketing',
    'Magazine Exposure'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Initialize EmailJS with your public key
      emailjs.init("FIQa1dPX43DxP_sxn"); // Replace with your EmailJS public key
      
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        reply_to: formData.email, 
        company: formData.company,
        phone: formData.phone,
        service: formData.service,
        message: formData.message,
        to_email: 'whiztoon212@gmail.com'
    };

      await emailjs.send(
        'service_sn7gxm8', // Replace with your EmailJS service ID
        'template_lu4u2kg', // Replace with your EmailJS template ID
        templateParams
      );

      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        service: '',
        message: ''
      });
    } catch (error) {
      console.error('Email send failed:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email Us",
      details: "fusioncraft.mutimedia@gmail.con",
      subDetails: "We'll respond within 24 hours",
      gradient: "from-blue-500 to-cyan-500",
      image: "src/assets/contact/email.jpg"
    },
    {
      icon: Phone,
      title: "Call Us",
      details: "+91 8149660812",
      subDetails: "Mon-Fri 9AM-6PM IST",
      gradient: "from-purple-500 to-pink-500",
      image: "src/assets/contact/Callus.jpg"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      details: "Balewadi Highstreet",
      subDetails: "Pune, Maharashtra, India 411001",
      gradient: "from-emerald-500 to-teal-500",
      image: "src/assets/contact/visitus.jpg"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: "Monday - Friday",
      subDetails: "9:00 AM - 6:00 PM EST",
      gradient: "from-orange-500 to-red-500",
      image: "/src/assets/contact/time.jpg"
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
              Get In <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Ready to transform your business? Let's discuss your project and create 
              something amazing together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Start Your Project
                <ArrowRight size={20} />
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
                Schedule Call
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Header Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="relative mx-auto max-w-4xl">
          <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="src/assets/contact/maincallsupport.jpg" 
              alt="Contact Us"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-80"></div>
            <div className="absolute inset-0 bg-black/20"></div>
            
            {/* Overlay Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  Contact & Support
                </h2>
                <p className="text-lg md:text-xl opacity-90 max-w-2xl px-4 drop-shadow-md">
                  Multiple ways to connect with our expert team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Multiple Ways to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Connect</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the most convenient way to reach out to us. We're here to help you succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {contactInfo.map((info, index) => (
            <div 
              key={index}
              className="group/card relative bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              {/* Contact Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={info.image} 
                  alt={info.title}
                  className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${info.gradient} opacity-60`}></div>
                <div className="absolute inset-0 bg-black/20"></div>
                
                {/* Contact Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 group-hover/card:scale-110 transition-transform duration-300">
                    <info.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>

              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${info.gradient} opacity-0 group-hover/card:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10 p-8 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover/card:text-gray-800">
                  {info.title}
                </h3>
                
                <p className="text-gray-800 font-semibold mb-2">
                  {info.details}
                </p>
                
                <p className="text-gray-600 text-sm">
                  {info.subDetails}
                </p>
              </div>

              {/* Hover Arrow */}
              <div className="absolute top-4 right-4 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 z-20">
                <ArrowRight size={20} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Form Side */}
            <div className="p-8 lg:p-12">
              <div className="mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Send us a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Message</span>
                </h3>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                </div>

                {/* Submit Status Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-lg">
                    <CheckCircle size={20} />
                    <span>Message sent successfully! We'll get back to you soon.</span>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-lg">
                    <span>Failed to send message. Please try again or contact us directly.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={20} />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Image Side */}
            <div className="relative bg-gradient-to-br from-blue-600 to-purple-600 p-8 lg:p-12 flex items-center">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 text-white">
                <h4 className="text-2xl font-bold mb-6">Why Choose Fusion Craft Multimedia?</h4>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-full p-2 flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Expert Team</h5>
                      <p className="text-white/80 text-sm">Experienced professionals dedicated to your success</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-full p-2 flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">24/7 Support</h5>
                      <p className="text-white/80 text-sm">Round-the-clock assistance for all your needs</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-full p-2 flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Proven Results</h5>
                      <p className="text-white/80 text-sm">Track record of delivering exceptional outcomes</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/20 rounded-full p-2 flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    <div>
                      <h5 className="font-semibold mb-1">Custom Solutions</h5>
                      <p className="text-white/80 text-sm">Tailored strategies for your unique business needs</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-8 border-t border-white/20">
                  <p className="text-sm text-white/80 mb-4">Follow us on social media</p>
                  <div className="flex gap-4">
                    <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-300">
                      <Linkedin size={20} />
                    </a>
                    <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-300">
                      <Twitter size={20} />
                    </a>
                    <a href="https://www.instagram.com/fusioncraft.multimedia?igsh=MTczandpMmRiNWgxaw==" className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-300">
                      <Instagram size={20} />
                    </a>
                    <a href="#" className="bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors duration-300">
                      <Globe size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto mb-10">
              Don't wait any longer. Contact us today and let's bring your vision to life 
              with our comprehensive digital solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-bold hover:bg-gray-100 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Get Free Consultation
                <ArrowRight size={20} />
              </button>
              <button className="border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:border-white/50 hover:bg-white/10 transition-all duration-300">
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}

    </div>
  );
};

export default Contact;