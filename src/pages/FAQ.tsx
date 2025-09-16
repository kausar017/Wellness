import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqData = [
    {
      category: "Getting Started",
      questions: [
        {
          question: "Do I need business experience to succeed with Herbalife?",
          answer: "No experience is required! Many of our most successful distributors started with zero business background. We provide comprehensive training, mentorship, and support from day one. Our proven system makes it easy for anyone with dedication to succeed."
        },
        {
          question: "What's the minimum investment to get started?",
          answer: "You can start with our basic starter kit from ฿2,450, which includes essential products and training materials. This gives you everything needed to begin your business and start earning immediately. We also offer payment plans for those who prefer to spread out their investment."
        },
        {
          question: "How long does it take to see results?",
          answer: "Most distributors see their first results within 30-90 days. This includes product sales, customer acquisition, and initial commissions. Building a sustainable business typically takes 6-12 months of consistent effort, but many achieve full-time income within 12-18 months."
        },
        {
          question: "Can I do this part-time while keeping my current job?",
          answer: "Absolutely! Most successful distributors start part-time while maintaining their current employment. This allows you to build your business gradually while having a stable income. Many transition to full-time once their Herbalife business exceeds their current salary."
        }
      ]
    },
    {
      category: "Income & Earnings",
      questions: [
        {
          question: "How much money can I make?",
          answer: "Your earning potential is unlimited and depends on your effort and commitment. Distributors earn 25-50% retail profit on products sold, plus wholesale commissions and leadership bonuses. Our top distributors earn six figures annually, while part-time distributors earn ฿15,000-45,000 monthly."
        },
        {
          question: "Are earnings guaranteed?",
          answer: "While we provide the tools, training, and system for success, earnings are not guaranteed. Success depends on your effort, consistency, and ability to share products and the opportunity with others. However, our 85% success rate shows that following our system leads to results."
        },
        {
          question: "When do I get paid?",
          answer: "Commissions are paid monthly, typically within 15-20 days after the end of each commission period. You can track your earnings through our online distributor portal and receive payments via bank transfer or check."
        },
        {
          question: "What are the different income streams?",
          answer: "You can earn through: 1) Retail profits (25-50% on products sold), 2) Wholesale commissions (25-42% on team volume), 3) Leadership bonuses (2-12% on group sales), 4) Car and travel incentives, and 5) Recognition rewards and trips."
        }
      ]
    },
    {
      category: "Training & Support",
      questions: [
        {
          question: "What kind of training do you provide?",
          answer: "We offer comprehensive training including: online training portal, product certification courses, business development training, leadership development programs, weekly team meetings, one-on-one mentorship, and access to our successful distributor network."
        },
        {
          question: "Do I get a mentor or sponsor?",
          answer: "Yes! Every new distributor is assigned a personal mentor who has achieved success in the business. Your mentor provides guidance, shares their experiences, and helps you navigate challenges. Many distributors credit their mentors as key to their success."
        },
        {
          question: "Is there ongoing support after I get started?",
          answer: "Absolutely! Support continues throughout your career. This includes regular training updates, advanced leadership programs, marketing materials, customer service support, and access to our growing community of successful distributors."
        },
        {
          question: "Can I attend company events and conventions?",
          answer: "Yes! We host regular regional meetings, national conventions, and international events. These provide valuable training, networking opportunities, and motivation. Many distributors attend events that help accelerate their business growth."
        }
      ]
    },
    {
      category: "Products & Business",
      questions: [
        {
          question: "Are Herbalife products safe and effective?",
          answer: "Yes, Herbalife products are backed by over 40 years of nutritional science and are manufactured in FDA-registered facilities. All products undergo rigorous testing and meet international quality standards. Millions of people worldwide have achieved their health goals using our products."
        },
        {
          question: "Do I have to sell products or can I just share the opportunity?",
          answer: "You can build your business in any way that suits your personality and lifestyle. Some distributors focus primarily on product sales, others on building a large team, and many do both. The choice is yours - our system supports all approaches."
        },
        {
          question: "What's the difference between a preferred customer and distributor?",
          answer: "Preferred customers enjoy wholesale pricing on products for personal use. Distributors can also retail products for profit, earn commissions on team sales, and build their own business. Both options provide access to our full product line and community."
        },
        {
          question: "Can I operate my business from anywhere?",
          answer: "Yes! Herbalife is a global opportunity that can be operated from anywhere with internet access. Many distributors run successful businesses while traveling, working from home, or living abroad. Our online tools make remote operation easy."
        }
      ]
    },
    {
      category: "Legal & Compliance",
      questions: [
        {
          question: "Is Herbalife legal in Thailand?",
          answer: "Yes, Herbalife operates legally in Thailand and is registered as an authorized distributor. We comply with all local regulations and provide proper tax documentation. Our business model follows direct selling guidelines established by Thai authorities."
        },
        {
          question: "Do I need any licenses or permits?",
          answer: "As a Herbalife distributor, you operate under our company license. We handle all regulatory compliance, tax reporting, and legal requirements. You simply focus on building your business while we manage the paperwork."
        },
        {
          question: "What are the terms and conditions?",
          answer: "Our distributor agreement is straightforward and fair. It outlines commission structures, policies, and expectations. We believe in transparency - all terms are clearly explained in our distributor guide, and our support team is always available to answer questions."
        },
        {
          question: "Can I cancel my distributorship if needed?",
          answer: "Yes, you can cancel your distributorship at any time. While we hope you stay and build a successful long-term business, we understand that circumstances change. Cancellation is simple and can be done through your distributor portal."
        }
      ]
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
            Frequently Asked Questions
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about starting your Herbalife business
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Common Questions Answered
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              We've compiled the most frequently asked questions to help you make an informed decision
            </p>
          </div>

          <div className="space-y-8">
            {faqData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-6 flex items-center">
                  <HelpCircle className="h-6 w-6 text-green-600 mr-3" />
                  {category.category}
                </h3>

                <div className="space-y-4">
                  {category.questions.map((faq, faqIndex) => {
                    const globalIndex = categoryIndex * 10 + faqIndex;
                    const isOpen = openFAQ === globalIndex;

                    return (
                      <div key={faqIndex} className="bg-white rounded-lg shadow-sm">
                        <button
                          onClick={() => toggleFAQ(globalIndex)}
                          className="w-full text-left p-6 focus:outline-none focus:ring-2 focus:ring-green-500 rounded-lg"
                        >
                          <div className="flex items-center justify-between">
                            <h4 className="text-lg font-montserrat font-semibold text-gray-800 pr-4">
                              {faq.question}
                            </h4>
                            <div className="flex-shrink-0">
                              {isOpen ? (
                                <ChevronUp className="h-5 w-5 text-green-600" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-green-600" />
                              )}
                            </div>
                          </div>
                        </button>

                        {isOpen && (
                          <div className="px-6 pb-6">
                            <div className="border-t border-gray-200 pt-4">
                              <p className="font-open-sans text-gray-600 leading-relaxed">
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Our team is here to help you every step of the way. Get personalized answers to your specific situation.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Call Us</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Speak directly with our business consultants for immediate answers.
              </p>
              <div className="text-2xl font-montserrat font-bold text-yellow-400">
                +66 XX XXX XXXX
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Email Support</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Send us your questions and we'll respond within 24 hours.
              </p>
              <div className="text-lg font-open-sans text-yellow-400">
                info@senseofsiam.com
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Live Chat</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Chat with our team during business hours for instant support.
              </p>
              <div className="text-lg font-open-sans text-yellow-400">
                Available 9 AM - 6 PM
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/business-inquiry"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg flex items-center"
            >
              Start Your Application
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/how-it-works"
              className="bg-white text-green-700 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Learn How It Works
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;