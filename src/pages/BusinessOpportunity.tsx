import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, Clock, DollarSign, Target, Award, Star, ArrowRight } from 'lucide-react';

const BusinessOpportunity = () => {
  const benefits = [
    {
      icon: <Users className="h-12 w-12 text-blue-600" />,
      title: "Be Your Own Boss",
      description: "Take control of your future with complete business ownership and decision-making power"
    },
    {
      icon: <Clock className="h-12 w-12 text-green-600" />,
      title: "Flexible Schedule",
      description: "Work when and where you want. Perfect for busy professionals, parents, and students"
    },
    {
      icon: <TrendingUp className="h-12 w-12 text-purple-600" />,
      title: "Unlimited Income Potential",
      description: "No income ceiling - your success is limited only by your commitment and effort"
    },
    {
      icon: <Target className="h-12 w-12 text-orange-600" />,
      title: "Help Others Transform Lives",
      description: "Make a meaningful difference while building your business and helping others reach their goals"
    },
    {
      icon: <Award className="h-12 w-12 text-red-600" />,
      title: "Join Global Community",
      description: "Become part of a worldwide network of successful entrepreneurs and wellness advocates"
    }
  ];

  const successPath = [
    {
      step: 1,
      title: "Start Your Business",
      description: "Complete simple registration and choose your starter package",
      timeline: "Day 1",
      details: "Get immediate access to products, training materials, and business tools"
    },
    {
      step: 2,
      title: "Learn the Products",
      description: "Master product knowledge through comprehensive training program",
      timeline: "Week 1-2",
      details: "Online courses, product samples, and certification programs available"
    },
    {
      step: 3,
      title: "Build Your Network",
      description: "Start sharing products and opportunity with friends and family",
      timeline: "Month 1-3",
      details: "Mentorship support, marketing materials, and proven strategies provided"
    },
    {
      step: 4,
      title: "Achieve Your Goals",
      description: "Reach your income and lifestyle objectives through consistent effort",
      timeline: "Ongoing",
      details: "Continuous support, recognition programs, and advancement opportunities"
    }
  ];

  const incomeOpportunities = [
    {
      type: "Retail Profits",
      percentage: "25-50%",
      description: "Earn immediate profits on every product you sell directly to customers",
      example: "Sell ฿1,000 of products, earn ฿250-500 profit"
    },
    {
      type: "Wholesale Profits", 
      percentage: "25-42%",
      description: "Build a customer base and earn ongoing wholesale commissions",
      example: "Team volume ฿10,000, earn ฿2,500-4,200 monthly"
    },
    {
      type: "Royalty Overrides",
      percentage: "2-12%",
      description: "Leadership bonuses based on your team's total sales volume",
      example: "Group volume ฿100,000, earn ฿2,000-12,000 bonus"
    },
    {
      type: "Bonuses & Incentives",
      percentage: "Variable",
      description: "Performance bonuses, trips, car programs, and recognition rewards",
      example: "Qualify for luxury trips, car bonuses, and cash incentives"
    }
  ];

  const successStories = [
    {
      name: "Sandra M.",
      achievement: "Million Club Member",
      story: "From part-time to full-time success in 18 months. Now earning 6-figures annually while helping thousands achieve their wellness goals.",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "18 months"
    },
    {
      name: "Robert T.",
      achievement: "Global Expansion Team",
      story: "Retired early from corporate job to build wellness business. Now operates in 5 countries with passive income streams.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "3 years"
    },
    {
      name: "Maria L.",
      achievement: "President's Team",
      story: "Single mom who built thriving business while raising three kids. Achieved financial freedom and time flexibility.",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "2 years"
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
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-800/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Build Your Wellness Empire
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed mb-8">
            Turn your passion for health into a thriving business with proven Herbalife opportunity
          </p>
          <Link
            to="/business-inquiry"
            className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-xl hover:bg-yellow-300 transition-colors shadow-xl transform hover:scale-105"
          >
            Start Your Business Journey
          </Link>
        </div>
      </section>

      {/* Why Start Your Business */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Why Start Your Herbalife Business?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Join millions of successful entrepreneurs worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group">
                <div className="flex items-center justify-center w-20 h-20 bg-white rounded-2xl mx-auto mb-6 group-hover:scale-110 transition-transform shadow-md">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {benefit.title}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 md:p-12 text-white text-center">
            <h3 className="text-3xl font-montserrat font-bold mb-4">
              Ready to Change Your Life?
            </h3>
            <p className="text-xl font-open-sans mb-8">
              Join thousands of entrepreneurs who chose freedom over traditional employment
            </p>
            <Link
              to="/join-community"
              className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Join Our Community
            </Link>
          </div>
        </div>
      </section>

      {/* Success Path */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Your Path to Success
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Follow our proven 4-step system to build your business
            </p>
          </div>

          <div className="relative">
            {/* Success Path Timeline */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-300"></div>

            <div className="space-y-12">
              {successPath.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center mb-6">
                        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-montserrat font-bold text-xl mr-4">
                          {item.step}
                        </div>
                        <div>
                          <h3 className="text-2xl font-montserrat font-bold text-gray-800">
                            {item.title}
                          </h3>
                          <p className="text-green-600 font-open-sans font-semibold">
                            {item.timeline}
                          </p>
                        </div>
                      </div>
                      <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                        {item.description}
                      </p>
                      <p className="font-open-sans text-sm text-gray-500 italic">
                        {item.details}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="w-8 h-8 bg-green-600 rounded-full border-4 border-white shadow-lg relative z-10 flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Income Opportunities */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-4">
              Multiple Income Streams
            </h2>
            <p className="text-xl font-open-sans">
              Diversified earning opportunities for sustainable income growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {incomeOpportunities.map((income, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="flex items-center mb-6">
                  <DollarSign className="h-10 w-10 text-yellow-300 mr-4" />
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
            <Link
              to="/business-inquiry"
              className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Learn About Income Potential
            </Link>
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
              Real people, real results, real financial freedom
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-montserrat font-bold text-gray-800 text-lg">
                      {story.name}
                    </h3>
                    <p className="text-green-600 font-open-sans font-semibold text-sm">
                      {story.achievement}
                    </p>
                    <p className="text-gray-500 font-open-sans text-xs">
                      Success in {story.timeFrame}
                    </p>
                  </div>
                </div>
                
                <p className="font-playfair italic text-gray-700 leading-relaxed mb-4">
                  "{story.story}"
                </p>
                
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Your Success Story Starts Today
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Join thousands of entrepreneurs who have found financial freedom and personal fulfillment through Herbalife
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/business-inquiry"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg flex items-center justify-center"
            >
              Start Your Business
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/join-community"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Join Community First
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-montserrat font-bold text-green-400">No Experience</div>
              <p className="font-open-sans text-gray-300">Required to start</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-montserrat font-bold text-green-400">Full Training</div>
              <p className="font-open-sans text-gray-300">Provided from day one</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-montserrat font-bold text-green-400">Ongoing Support</div>
              <p className="font-open-sans text-gray-300">Mentorship included</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessOpportunity;