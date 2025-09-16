import React, { useState } from 'react';
import { Send, HelpCircle, Package, Truck, RotateCcw, FileText } from 'lucide-react';

const GeneralInquiry = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    contactMethod: 'email'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const faqQuickLinks = [
    {
      icon: <Package className="h-6 w-6 text-blue-600" />,
      title: "Product Information",
      description: "Learn about ingredients, benefits, and usage instructions for all our wellness products",
      topics: ["Nutritional content", "Usage guidelines", "Product comparisons", "Ingredient details"]
    },
    {
      icon: <Truck className="h-6 w-6 text-green-600" />,
      title: "Shipping & Delivery",
      description: "Get details about shipping costs, delivery times, and tracking your orders",
      topics: ["Delivery timeframes", "Shipping costs", "Order tracking", "International shipping"]
    },
    {
      icon: <RotateCcw className="h-6 w-6 text-orange-600" />,
      title: "Return Policy",
      description: "Understand our 30-day satisfaction guarantee and return process",
      topics: ["Return procedures", "Refund timeline", "Exchange options", "Product condition requirements"]
    },
    {
      icon: <FileText className="h-6 w-6 text-purple-600" />,
      title: "Nutritional Guidelines",
      description: "Get expert advice on incorporating our products into your wellness routine",
      topics: ["Dosage recommendations", "Meal planning", "Wellness programs", "Health goals"]
    }
  ];

  const commonQuestions = [
    {
      question: "How do I know which products are right for me?",
      answer: "Our wellness experts provide personalized consultations to match products with your health goals, lifestyle, and dietary preferences."
    },
    {
      question: "Are your products suitable for people with allergies?",
      answer: "We provide detailed ingredient lists and allergen information for all products. Please consult with our team if you have specific allergy concerns."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping is 2-3 business days within Bangkok and 3-5 business days for other provinces. Express shipping options are available."
    },
    {
      question: "Can I cancel or modify my order?",
      answer: "Orders can be modified or cancelled within 2 hours of placement. Contact us immediately if you need to make changes."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <HelpCircle className="h-16 w-16 text-blue-200 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-6">
            We're Here to Help
          </h1>
          <p className="text-xl md:text-2xl font-open-sans max-w-3xl mx-auto leading-relaxed">
            Have questions about our products or services? Send us a message and we'll get back to you within 24 hours
          </p>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Quick Help Topics
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Find instant answers to common questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {faqQuickLinks.map((link, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mx-auto mb-6 group-hover:bg-blue-50 transition-colors">
                  {link.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4 text-center">
                  {link.title}
                </h3>
                <p className="font-open-sans text-gray-600 text-center mb-6">
                  {link.description}
                </p>
                <div className="space-y-2">
                  {link.topics.map((topic, idx) => (
                    <div key={idx} className="flex items-center justify-center">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-open-sans">
                        {topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Send Us Your Question
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Fill out the form below and our team will respond within 24 hours
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-50 rounded-3xl p-8 md:p-12 shadow-xl">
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
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors"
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
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="phone" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="+66 XX-XXX-XXXX"
                />
              </div>
              
              <div>
                <label htmlFor="contactMethod" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                  Preferred Contact Method
                </label>
                <select
                  id="contactMethod"
                  name="contactMethod"
                  value={formData.contactMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors"
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone Call</option>
                  <option value="line">LINE Message</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="subject" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors"
                placeholder="Brief description of your inquiry"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-montserrat font-semibold text-gray-700 mb-2">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl font-open-sans focus:border-blue-500 focus:outline-none transition-colors resize-none"
                placeholder="Please provide details about your question or concern..."
              ></textarea>
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Send Message
                <Send className="ml-2 h-5 w-5" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Common Questions */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Common Questions
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              See if your question is already answered below
            </p>
          </div>

          <div className="space-y-6">
            {commonQuestions.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {item.question}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Other Ways to Reach Us
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Choose the contact method that works best for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl border border-blue-200">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Send className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Live Chat
              </h3>
              <p className="font-open-sans text-gray-600 mb-6">
                Get instant answers to quick questions through our live chat support
              </p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-blue-700 transition-colors">
                Start Chat
              </button>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-2xl border border-green-200">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Knowledge Base
              </h3>
              <p className="font-open-sans text-gray-600 mb-6">
                Browse our comprehensive help articles and product guides
              </p>
              <button className="bg-green-600 text-white px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors">
                Browse Articles
              </button>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl border border-purple-200">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Schedule Call
              </h3>
              <p className="font-open-sans text-gray-600 mb-6">
                Book a personal consultation with our wellness experts
              </p>
              <button className="bg-purple-600 text-white px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-purple-700 transition-colors">
                Book Consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GeneralInquiry;