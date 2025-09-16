import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, MessageCircle, Users, HeadphonesIcon, FileText } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: <Phone className="h-8 w-8 text-green-600" />,
      title: "Phone Support",
      description: "Speak directly with our wellness experts",
      contact: "+66 2-XXX-XXXX",
      hours: "Mon-Fri, 9AM-6PM",
      action: "Call Now"
    },
    {
      icon: <Mail className="h-8 w-8 text-blue-600" />,
      title: "Email Support",
      description: "Get detailed answers to your questions",
      contact: "info@senseofsiam.com",
      hours: "24/7 Response",
      action: "Send Email"
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-purple-600" />,
      title: "LINE Chat",
      description: "Instant messaging support in Thai/English",
      contact: "@senseofsiam",
      hours: "Daily, 8AM-10PM",
      action: "Chat Now"
    },
    {
      icon: <MapPin className="h-8 w-8 text-red-600" />,
      title: "Office Location",
      description: "Visit our wellness center in Bangkok",
      contact: "Bangkok, Thailand",
      hours: "By Appointment",
      action: "Get Directions"
    }
  ];

  const quickLinks = [
    {
      icon: <FileText className="h-6 w-6 text-blue-600" />,
      title: "General Inquiry",
      description: "Product questions, orders, general support",
      link: "/general-inquiry",
      bgColor: "from-blue-50 to-blue-100",
      borderColor: "border-blue-200"
    },
    {
      icon: <HeadphonesIcon className="h-6 w-6 text-green-600" />,
      title: "Distributor Support",
      description: "Business tools, training, distributor resources",
      link: "/distributor-support",
      bgColor: "from-green-50 to-green-100", 
      borderColor: "border-green-200"
    },
    {
      icon: <Users className="h-6 w-6 text-purple-600" />,
      title: "Business Inquiry",
      description: "Start your business, opportunity questions",
      link: "/business-inquiry",
      bgColor: "from-purple-50 to-purple-100",
      borderColor: "border-purple-200"
    }
  ];

  const faqs = [
    {
      question: "How do I place an order?",
      answer: "You can place orders through our distributors, online platform, or by contacting us directly. We'll help you find the best ordering method for your needs."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day satisfaction guarantee. If you're not completely satisfied with your products, you can return them for a full refund or exchange."
    },
    {
      question: "Do you ship nationwide?",
      answer: "Yes, we ship throughout Thailand with fast and reliable delivery. Most orders are delivered within 2-3 business days in Bangkok and 3-5 days for other provinces."
    },
    {
      question: "How can I become a distributor?",
      answer: "Starting your Herbalife business is simple! Complete our business inquiry form or contact us directly to learn about starter packages and training programs."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/80 to-green-600/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Let's Start Your Wellness Journey Together
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Whether you have questions about products, need support, or want to explore business opportunities, we're here to help
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Multiple Ways to Reach Us
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Choose the contact method that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-green-300 hover:shadow-lg transition-all duration-300 text-center group">
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mx-auto mb-6 group-hover:bg-green-50 transition-colors">
                  {method.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3">
                  {method.title}
                </h3>
                <p className="font-open-sans text-gray-600 mb-4">
                  {method.description}
                </p>
                <div className="space-y-2 mb-6">
                  <p className="font-montserrat font-semibold text-green-600">
                    {method.contact}
                  </p>
                  <div className="flex items-center justify-center text-sm text-gray-500">
                    <Clock className="h-4 w-4 mr-1" />
                    {method.hours}
                  </div>
                </div>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors">
                  {method.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Quick Contact Options
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Get specific help for your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <Link
                key={index}
                to={link.link}
                className={`bg-gradient-to-br ${link.bgColor} border-2 ${link.borderColor} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group`}
              >
                <div className="flex items-center mb-6">
                  <div className="bg-white p-3 rounded-full mr-4 shadow-sm">
                    {link.icon}
                  </div>
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 group-hover:text-green-600 transition-colors">
                    {link.title}
                  </h3>
                </div>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {link.description}
                </p>
                <div className="mt-6 flex items-center text-green-600 font-montserrat font-semibold">
                  Get Help Now
                  <svg className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Office Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-montserrat font-bold text-gray-800">
                Visit Our Wellness Center
              </h2>
              <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                Located in the heart of Bangkok, our wellness center offers personalized consultations, 
                product demonstrations, and business opportunity presentations. Schedule an appointment 
                to experience our products firsthand and meet our expert team.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-green-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-montserrat font-semibold text-gray-800">Address</h3>
                    <p className="font-open-sans text-gray-600">Bangkok, Thailand</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-green-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-montserrat font-semibold text-gray-800">Hours</h3>
                    <div className="font-open-sans text-gray-600">
                      <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p>Saturday: 10:00 AM - 4:00 PM</p>
                      <p>Sunday: By Appointment Only</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-green-600 mr-4 mt-1" />
                  <div>
                    <h3 className="font-montserrat font-semibold text-gray-800">Services Available</h3>
                    <div className="font-open-sans text-gray-600">
                      <p>• Personal wellness consultations</p>
                      <p>• Product trials and demonstrations</p>
                      <p>• Business opportunity presentations</p>
                      <p>• Training and support sessions</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="bg-green-600 text-white px-8 py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors shadow-lg">
                Schedule Appointment
              </button>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Wellness Center"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-green-600 text-white p-6 rounded-2xl shadow-lg">
                <p className="font-montserrat font-bold text-xl">50+</p>
                <p className="font-open-sans text-sm">Consultations Weekly</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {faq.question}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Don't wait to begin your wellness transformation or business opportunity. 
            Contact us today and take the first step towards a healthier, more prosperous future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/general-inquiry"
              className="bg-white text-green-600 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Ask About Products
            </Link>
            <Link
              to="/business-inquiry"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Explore Business Opportunity
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;