import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, DollarSign, TrendingUp, Award, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      step: 1,
      title: "Choose Your Path",
      description: "Select between becoming a preferred customer or distributor based on your goals",
      icon: <Users className="h-8 w-8 text-green-600" />,
      details: [
        "Preferred Customer: Enjoy wholesale pricing",
        "Distributor: Build your own business",
        "Both options available with full support"
      ]
    },
    {
      step: 2,
      title: "Complete Registration",
      description: "Simple online registration process with immediate access to products and training",
      icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
      details: [
        "Online application takes 10-15 minutes",
        "Instant approval and product access",
        "Welcome kit with training materials"
      ]
    },
    {
      step: 3,
      title: "Learn & Grow",
      description: "Access comprehensive training, product knowledge, and business development resources",
      icon: <Award className="h-8 w-8 text-purple-600" />,
      details: [
        "24/7 online training portal",
        "Product certification programs",
        "Business coaching and mentorship"
      ]
    },
    {
      step: 4,
      title: "Build & Earn",
      description: "Share products, build your network, and earn commissions on your success",
      icon: <TrendingUp className="h-8 w-8 text-orange-600" />,
      details: [
        "Retail profit margins up to 50%",
        "Leadership bonuses and incentives",
        "Unlimited income potential"
      ]
    }
  ];

  const incomeStreams = [
    {
      type: "Retail Profits",
      description: "Earn immediate profits on every product you sell",
      percentage: "25-50%",
      example: "Sell ฿1,000 of products, earn ฿250-500 profit",
      icon: <DollarSign className="h-6 w-6 text-green-600" />
    },
    {
      type: "Wholesale Commissions",
      description: "Build a customer base and earn ongoing commissions",
      percentage: "25-42%",
      example: "Team volume ฿10,000, earn ฿2,500-4,200 monthly",
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    {
      type: "Leadership Bonuses",
      description: "Leadership bonuses based on team performance",
      percentage: "2-12%",
      example: "Group volume ฿100,000, earn ฿2,000-12,000 bonus",
      icon: <Award className="h-6 w-6 text-purple-600" />
    }
  ];

  const requirements = [
    {
      title: "No Experience Required",
      description: "You don't need business experience to succeed with Herbalife",
      icon: <CheckCircle className="h-8 w-8 text-green-600" />
    },
    {
      title: "Low Startup Cost",
      description: "Start with affordable starter packages from ฿2,450",
      icon: <DollarSign className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Flexible Schedule",
      description: "Work when and where you want - perfect for busy lifestyles",
      icon: <Users className="h-8 w-8 text-purple-600" />
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/80 to-green-600/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            How It Works
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Your step-by-step guide to building a successful Herbalife business
          </p>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              4 Simple Steps to Success
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              We've made it easy to start and grow your Herbalife business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-br from-green-100 to-green-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-montserrat font-bold text-lg mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {step.title}
                </h3>
                <p className="font-open-sans text-gray-600 mb-6 leading-relaxed">
                  {step.description}
                </p>
                <ul className="text-left space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start text-sm font-open-sans text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Income Opportunities */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Multiple Income Streams
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Diversified earning opportunities for sustainable income growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {incomeStreams.map((income, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="flex items-center mb-6">
                  <div className="bg-white/20 p-3 rounded-lg mr-4">
                    {income.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-montserrat font-bold">
                      {income.type}
                    </h3>
                    <p className="text-3xl font-montserrat font-bold text-yellow-300">
                      {income.percentage}
                    </p>
                  </div>
                </div>
                <p className="font-open-sans text-white/90 leading-relaxed mb-4">
                  {income.description}
                </p>
                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="font-open-sans text-sm text-white/80">
                    <strong>Example:</strong> {income.example}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-xl font-open-sans mb-8">
              * Earnings are not guaranteed and depend on individual effort and market conditions
            </p>
          </div>
        </div>
      </section>

      {/* Requirements & Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Why Start Your Business?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              The perfect opportunity for entrepreneurs and wellness enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {requirements.map((req, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="flex justify-center mb-6">
                  {req.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {req.title}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {req.description}
                </p>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-8 text-center">
              Your Success Timeline
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-montserrat font-bold text-green-600">1</span>
                </div>
                <h4 className="font-montserrat font-semibold text-gray-800 mb-2">Week 1</h4>
                <p className="text-sm font-open-sans text-gray-600">Complete training & get certified</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-montserrat font-bold text-blue-600">1</span>
                </div>
                <h4 className="font-montserrat font-semibold text-gray-800 mb-2">Month 1</h4>
                <p className="text-sm font-open-sans text-gray-600">Build your first customers</p>
              </div>
              <div className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-montserrat font-bold text-purple-600">3</span>
                </div>
                <h4 className="font-montserrat font-semibold text-gray-800 mb-2">Months 3-6</h4>
                <p className="text-sm font-open-sans text-gray-600">Achieve leadership rank</p>
              </div>
              <div className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-montserrat font-bold text-orange-600">∞</span>
                </div>
                <h4 className="font-montserrat font-semibold text-gray-800 mb-2">Ongoing</h4>
                <p className="text-sm font-open-sans text-gray-600">Unlimited growth potential</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Join thousands of successful entrepreneurs who've found financial freedom and personal fulfillment through Herbalife
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/business-inquiry"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg flex items-center"
            >
              Start Your Business
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/join-community"
              className="bg-white text-green-700 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Join Our Community
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;