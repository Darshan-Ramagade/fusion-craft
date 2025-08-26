// BookOnline.jsx
import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, User, Phone, Video, MapPin, CheckCircle } from 'lucide-react';

const services = [
  {
    id: 1,
    title: "PPC Advertising",
    description: "Drive targeted traffic and maximize ROI with strategic pay-per-click campaigns",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: true,
    features: ["Google Ads Setup", "Campaign Optimization", "Performance Analytics", "Monthly Reports"]
  },
  {
    id: 2,
    title: "Social Media Management",
    description: "Engage & Grow Your Audience with strategic social media campaigns",
    image: "https://images.unsplash.com/photo-1611926653458-09294b3142bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: true,
    features: ["Content Creation", "Community Management", "Analytics & Reporting", "Strategy Development"]
  },
  {
    id: 3,
    title: "Google Ads",
    description: "Maximize your reach with targeted Google advertising campaigns",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: true,
    features: ["Search Ads", "Display Campaigns", "Shopping Ads", "Performance Tracking"]
  },
  {
    id: 4,
    title: "YouTube Ads",
    description: "Reach millions with compelling video advertising campaigns",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: true,
    features: ["Video Ad Creation", "Audience Targeting", "Campaign Management", "ROI Optimization"]
  },
  {
    id: 5,
    title: "Content Creation",
    description: "Professional content that engages and converts your audience",
    image: "https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: true,
    features: ["Blog Writing", "Social Media Content", "Video Scripts", "SEO Optimization"]
  },
  {
    id: 6,
    title: "Content Calendar",
    description: "Strategic planning and scheduling for consistent brand messaging",
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    pricing: "Ended",
    negotiable: true,
    available: false,
    features: ["Monthly Planning", "Content Strategy", "Publishing Schedule", "Performance Tracking"]
  }
];

const timeSlots = [
  "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
  "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
];

export default function BookOnline() {
  const [selectedService, setSelectedService] = useState(null);
  const [bookingType, setBookingType] = useState(null); // 'course' or 'call'
  const [bookingStep, setBookingStep] = useState('services'); // 'services', 'type', 'details', 'confirmation'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    callType: 'video', // 'video', 'phone', 'person'
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleServiceSelect = (service) => {
    if (!service.available) {
      alert("This service is not available. Please contact for more information.");
      return;
    }
    setSelectedService(service);
    setBookingStep('type');
  };

  const handleBookingTypeSelect = (type) => {
    setBookingType(type);
    setBookingStep('details');
  };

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
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingStep('confirmation');
    }, 2000);
  };

  const resetBooking = () => {
    setSelectedService(null);
    setBookingType(null);
    setBookingStep('services');
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      callType: 'video',
      message: ''
    });
  };

  // Confirmation Page
  if (bookingStep === 'confirmation') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for booking {bookingType === 'course' ? 'a course' : 'a call'} for {selectedService.title}.
              We'll contact you shortly to confirm the details.
            </p>
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Booking Summary</h3>
              <div className="text-left space-y-2">
                <p><span className="font-medium">Service:</span> {selectedService.title}</p>
                <p><span className="font-medium">Type:</span> {bookingType === 'course' ? 'Course' : 'Consultation Call'}</p>
                <p><span className="font-medium">Name:</span> {formData.name}</p>
                <p><span className="font-medium">Email:</span> {formData.email}</p>
                {formData.date && <p><span className="font-medium">Date:</span> {formData.date}</p>}
                {formData.time && <p><span className="font-medium">Time:</span> {formData.time}</p>}
              </div>
            </div>
            <button
              onClick={resetBooking}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Book Another Service
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Booking Details Form
  if (bookingStep === 'details') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setBookingStep('type')}
            className="flex items-center text-purple-600 hover:text-purple-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Booking Type
          </button>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Book {bookingType === 'course' ? 'Course' : 'Consultation Call'}
              </h2>
              <p className="text-gray-600">Service: {selectedService.title}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {bookingType === 'call' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                        Preferred Time *
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Call Type *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="callType"
                          value="video"
                          checked={formData.callType === 'video'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <Video className="w-5 h-5 mr-2 text-purple-600" />
                        Video Call
                      </label>
                      <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="callType"
                          value="phone"
                          checked={formData.callType === 'phone'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <Phone className="w-5 h-5 mr-2 text-purple-600" />
                        Phone Call
                      </label>
                      <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                        <input
                          type="radio"
                          name="callType"
                          value="person"
                          checked={formData.callType === 'person'}
                          onChange={handleInputChange}
                          className="mr-3"
                        />
                        <MapPin className="w-5 h-5 mr-2 text-purple-600" />
                        In Person
                      </label>
                    </div>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Tell us more about your requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium disabled:opacity-50"
              >
                {isSubmitting ? 'Booking...' : `Book ${bookingType === 'course' ? 'Course' : 'Call'}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Booking Type Selection
  if (bookingStep === 'type') {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setBookingStep('services')}
            className="flex items-center text-purple-600 hover:text-purple-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Services
          </button>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedService.title}</h2>
            <p className="text-xl text-gray-600">{selectedService.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div
              onClick={() => handleBookingTypeSelect('course')}
              className="bg-white rounded-lg shadow-lg p-8 cursor-pointer hover:shadow-xl transition-shadow border-2 border-transparent hover:border-purple-200"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Book a Course</h3>
                <p className="text-gray-600 mb-6">
                  Learn comprehensive skills and strategies through our structured course program
                </p>
                <ul className="text-left space-y-2 mb-8">
                  {selectedService.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium">
                  Select Course
                </button>
              </div>
            </div>

            <div
              onClick={() => handleBookingTypeSelect('call')}
              className="bg-white rounded-lg shadow-lg p-8 cursor-pointer hover:shadow-xl transition-shadow border-2 border-transparent hover:border-purple-200"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Phone className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Book a Call</h3>
                <p className="text-gray-600 mb-6">
                  Schedule a one-on-one consultation to discuss your specific needs and requirements
                </p>
                <ul className="text-left space-y-2 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-gray-700">30-60 minute consultation</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-gray-700">Personalized recommendations</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-gray-700">Strategic planning session</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span className="text-gray-700">Follow-up action plan</span>
                  </li>
                </ul>
                <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Select Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Services Listing (Main View)
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our comprehensive range of digital marketing and multimedia services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`bg-white rounded-lg shadow-md overflow-hidden transition-all ${
                service.available
                  ? 'hover:shadow-lg cursor-pointer'
                  : 'opacity-75 cursor-not-allowed'
              }`}
              onClick={() => handleServiceSelect(service)}
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {service.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-2">
                    <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      {service.pricing}
                    </span>
                    {service.negotiable && (
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                        Negotiable
                      </span>
                    )}
                  </div>
                </div>

                {!service.available && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                    <p className="text-sm text-yellow-800">
                      This service is not available, please contact for more information.
                    </p>
                  </div>
                )}

                <button
                  className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                    service.available
                      ? 'bg-purple-600 text-white hover:bg-purple-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleServiceSelect(service);
                  }}
                >
                  {service.available ? 'View Course' : 'Contact Us'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Available Spots Info */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">Available spots</p>
          <p className="text-sm text-gray-500">
            Limited seats available for each service. Book early to secure your spot!
          </p>
        </div>
      </div>
    </div>
  );
}