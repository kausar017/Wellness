import React, { useState } from 'react';
import { Send, TrendingUp, Users, DollarSign, Clock, CheckCircle, Star, Calendar } from 'lucide-react';

const BusinessInquiry = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentOccupation: '',
    whyInterested: '',
    experience: '',
    meetingTime: '',
    hearAbout: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Business inquiry submitted:', formData);
    // Handle form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nextSteps = [
    {
      step: 1,
      title: "Submit inquiry form",
      description: "Complete the form below with your information and business interests",
      time: "2 minutes"
    },
    {
      step: 2, 
      title: "Schedule consultation call",
      description: "We'll contact you within 24 hours to schedule a personal consultation",
      time: "24 hours"
    },
    {
      step: 3,
      title: "Attend business presentation",
      description: "Join a detailed presentation about the Herbalife business opportunity",
      time: "1 hour"
    },
    {
      step: 4,
      title: "Choose your starter package",
      description: "Select the business package that aligns with your goals and budget",
      time: "15 minutes"
    },
    {
      step: 5,
      title: "Begin your success journey",
      description: "Start your training program and begin building your wellness business",
      time: "Week 1"
    }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="h-6 w-6 text-green-600" />,
      title: "Unlimited Income Potential",
      description: "No salary cap - your income grows with your effort and success"
    },
    {
      icon: <Clock className="h-6 w-6 text-blue-600" />,
      title: "Flexible Schedule",
      description: "Work around your life - perfect for busy professionals and parents"
    },
    {
      icon: <Users className="h-6 w-6 text-purple-600" />,
      title: "Global Community",
      description: "Join millions of successful distributors worldwide"
    },
    {
      icon: <DollarSign className="h-6 w-6 text-orange-600" />,
      title: "Multiple Income Streams",
      description: "Earn through retail sales, wholesale profits, and leadership bonuses"
    }
  ];

  const testimonials = [
    {
      name: "Michelle T.",
      role: "President's Team",
      text: "Starting my Herbalife business was the best decision I ever made. I now earn more than my corporate job while helping others transform their lives.",
      achievement: "₿150K+ Annual Income",
      timeFrame: "2 years",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
    },
    {
      name: "Robert K.",
      role: "Global Expansion Team",
      text: "I retired early thanks to the passive income from my Herbalife business. The freedom to spend time with family is priceless.",
      achievement: "Early Retirement at 45",
      timeFrame: "3 years",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
    }
  ];

  const starterPackages = [
    {
      name: "Essential Start",
      price: "₿3,500",
      description: "Perfect for getting started with basic products and training",
      includes: ["Starter product kit", "Basic training materials", "Digital business tools", "30-day support"]
    },
    {
      name: "Business Builder",
      price: "₿7,500",
      description: "Comprehensive package for serious business builders",
      includes: ["Full product selection", "Complete training program", "Marketing materials", "Personal mentor", "90-day support"],
      popular: true
    },
    {
      name: "Success Accelerator", 
      price: "₿12,500",
      description: "Premium package for maximum business growth potential",
      includes: ["Premium product inventory", "VIP training access", "Professional marketing kit", "Priority support", "6-month mentorship"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="h-16 w-16 text-purple-200 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-6">
            Ready to Start Your Wellness Business?
          </h1>
          <p className="text-xl md:text-2xl font-open-sans max-w-3xl mx-auto leading-relaxed">
            Take the first step towards financial freedom and helping others achieve their health goals
          </p>
        </div>
      </section>

      {/* Business Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Why Choose Herbalife Business?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Join thousands of successful entrepreneurs worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl mx-auto mb-4 shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-3">
                  {benefit.title}
                </h3>
                <p className="font-open-sans text-gray-600 text-sm">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Starter Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Choose Your Starter Package
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Select the package that best fits your goals and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {starterPackages.map((pkg, index) => (
              <div key={index} className={`bg-white rounded-3xl p-8 shadow-lg ${pkg.popular ? 'ring-4 ring-green-500 relative' : ''}`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-2 rounded-full font-montserrat font-bold text-sm">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-2">
                    {pkg.name}
                  </h3>
                  <div className="text-4xl font-montserrat font-bold text-green-600 mb-4">
                    {pkg.price}
                  </div>
                  <p className="font-open-sans text-gray-600">
                    {pkg.description}
                  </p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {pkg.includes.map((item, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="font-open-sans text-gray-700 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-full font-montserrat font-bold text-lg transition-colors ${
                  pkg.popular 
                    ? 'bg-green-600 text-white hover:bg-green-700' 
                    : 'border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white'
                }`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Success Stories
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Real results from people who started just like you
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {testimonials.map((testimonial, index) => (
              <div key={index}  className="bg-gradient-to-br from-green-50 to-green-100 rounded-3xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-montserrat font-bold text-gray-800 text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-green-600 font-open-sans font-semibold text-sm">
                      {testimonial.role}
                    </p>
                    <p className="text-gray-500 font-open-sans text-xs">
                      Success in {testimonial.timeFrame}
                    </p>
                  </div>
                </div>
                
                <p className="font-playfair italic text-gray-700 text-lg leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                
                <div className="bg-white p-4 rounded-2xl">
                  <p className="font-montserrat font-bold text-green-600 text-center">
                    {testimonial.achievement}
                  </p>
                </div>

                <div className="flex justify-center mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Inquiry Form */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Start Your Business Journey
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Complete this form to schedule your free business consultation
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 md:p-12 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="fullName" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="+66 XX-XXX-XXXX"
                />
              </div>
              
              <div>
                <label htmlFor="currentOccupation" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Current Occupation
                </label>
                <input
                  type="text"
                  id="currentOccupation"
                  name="currentOccupation"
                  value={formData.currentOccupation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                  placeholder="Your current job/profession"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="whyInterested" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                Why are you interested in Herbalife business? *
              </label>
              <textarea
                id="whyInterested"
                name="whyInterested"
                value={formData.whyInterested}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your goals and motivation..."
              ></textarea>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="experience" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Previous sales/business experience?
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                >
                  <option value="">Select your experience level</option>
                  <option value="none">No previous experience</option>
                  <option value="some">Some sales experience</option>
                  <option value="experienced">Experienced in sales</option>
                  <option value="business-owner">Previous business owner</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="meetingTime" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Preferred meeting time
                </label>
                <select
                  id="meetingTime"
                  name="meetingTime"
                  value={formData.meetingTime}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
                >
                  <option value="">Select preferred time</option>
                  <option value="morning">Morning (9AM-12PM)</option>
                  <option value="afternoon">Afternoon (1PM-5PM)</option>
                  <option value="evening">Evening (6PM-9PM)</option>
                  <option value="weekend">Weekend</option>
                </select>
              </div>
            </div>

            <div className="mb-8">
              <label htmlFor="hearAbout" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                How did you hear about us?
              </label>
              <select
                id="hearAbout"
                name="hearAbout"
                value={formData.hearAbout}
                onChange={handleChange}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-purple-500 focus:outline-none transition-colors"
              >
                <option value="">Select an option</option>
                <option value="friend">Friend/Family referral</option>
                <option value="social-media">Social media</option>
                <option value="google">Google search</option>
                <option value="distributor">Herbalife distributor</option>
                <option value="event">Event/Presentation</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="inline-flex items-center bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-full font-montserrat font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Schedule Free Business Consultation
                <Send className="ml-2 h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              What Happens Next?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Your journey to business success starts with these simple steps
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-purple-200"></div>
            
            <div className="space-y-12">
              {nextSteps.map((step, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="bg-gradient-to-r from-purple-500 to-blue-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-montserrat font-bold text-xl mr-4">
                          {step.step}
                        </div>
                        <div>
                          <h3 className="text-xl font-montserrat font-bold text-gray-800">
                            {step.title}
                          </h3>
                          <p className="text-purple-600 font-open-sans text-sm">
                            Time: {step.time}
                          </p>
                        </div>
                      </div>
                      <p className="font-open-sans text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="w-6 h-6 bg-purple-600 rounded-full border-4 border-white shadow-lg relative z-10"></div>
                  </div>
                  
                  <div className="w-full md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Calendar className="h-16 w-16 text-purple-200 mx-auto mb-6" />
          <h2 className="text-4xl font-montserrat font-bold mb-6">
            Don't Wait - Your Future Starts Today!
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Thousands of people are already building successful Herbalife businesses. 
            Join them and start creating the life you've always wanted.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Free Consultation</h3>
              <p className="font-open-sans">No cost, no obligation</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Expert Guidance</h3>
              <p className="font-open-sans">Personal business mentor</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Proven System</h3>
              <p className="font-open-sans">40+ years of success</p>
            </div>
          </div>

          <button className="inline-flex items-center bg-yellow-400 text-gray-800 px-12 py-5 rounded-full font-montserrat font-bold text-xl hover:bg-yellow-300 transition-colors shadow-xl transform hover:scale-105">
            <Calendar className="mr-3 h-6 w-6" />
            Schedule My Free Consultation Now
          </button>

          <p className="font-open-sans text-purple-200 mt-6 text-sm">
            * Limited consultation slots available each week
          </p>
        </div>
      </section>
    </div>
  );
};

export default BusinessInquiry;