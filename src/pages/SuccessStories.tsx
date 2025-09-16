import React from 'react';
import { Link } from 'react-router-dom';
import { Star, TrendingUp, Users, Award } from 'lucide-react';

const SuccessStories = () => {
  const successStories = [
    {
      name: "Sandra M.",
      achievement: "Million Club Member",
      story: "From part-time to full-time success in 18 months. Now earning 6-figures annually while helping thousands achieve their wellness goals.",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "18 months",
      income: "฿85,000+/month",
      team: "50+ active distributors",
      location: "Bangkok"
    },
    {
      name: "Robert T.",
      achievement: "Global Expansion Team",
      story: "Retired early from corporate job to build wellness business. Now operates in 5 countries with passive income streams.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "3 years",
      income: "฿120,000+/month",
      team: "200+ distributors",
      location: "Chiang Mai"
    },
    {
      name: "Maria L.",
      achievement: "President's Team",
      story: "Single mom who built thriving business while raising three kids. Achieved financial freedom and time flexibility.",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "2 years",
      income: "฿65,000+/month",
      team: "30+ distributors",
      location: "Phuket"
    },
    {
      name: "David K.",
      achievement: "Emerald Club",
      story: "Started with zero business experience. Now leading a team of 75 distributors and earning more than his previous corporate salary.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "14 months",
      income: "฿45,000+/month",
      team: "75+ distributors",
      location: "Pattaya"
    },
    {
      name: "Lisa C.",
      achievement: "Ruby Club",
      story: "Used business to fund her education. Now has multiple degrees and a thriving wellness empire that supports her family.",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "2.5 years",
      income: "฿55,000+/month",
      team: "40+ distributors",
      location: "Hua Hin"
    },
    {
      name: "Michael S.",
      achievement: "Diamond Club",
      story: "Former teacher who found his calling in wellness. Built a legacy business that continues to grow and help others.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      timeFrame: "4 years",
      income: "฿150,000+/month",
      team: "300+ distributors",
      location: "Bangkok"
    }
  ];

  const stats = [
    { label: "Average Time to First Rank", value: "90 days", icon: <TrendingUp className="h-6 w-6" /> },
    { label: "Active Distributors", value: "500+", icon: <Users className="h-6 w-6" /> },
    { label: "Success Rate", value: "85%", icon: <Award className="h-6 w-6" /> },
    { label: "Average Monthly Income", value: "฿45,000+", icon: <Star className="h-6 w-6" /> }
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
            Success Stories
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Real people, real results - discover how ordinary people achieved extraordinary success
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Success by the Numbers
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Proven results from our thriving community of entrepreneurs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="flex justify-center mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-montserrat font-bold text-yellow-400 mb-2">
                    {stat.value}
                  </div>
                  <p className="font-open-sans text-green-100 text-sm">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Real Success Stories
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Ordinary people achieving extraordinary results through dedication and our proven system
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-montserrat font-bold text-gray-800 text-lg">
                        {story.name}
                      </h3>
                      <p className="text-green-600 font-open-sans font-semibold text-sm">
                        {story.achievement}
                      </p>
                      <p className="text-gray-500 font-open-sans text-xs">
                        {story.location} • Success in {story.timeFrame}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-montserrat font-bold text-green-600">
                      {story.income}
                    </div>
                    <div className="text-xs text-gray-500 font-open-sans">
                      Monthly Income
                    </div>
                  </div>
                </div>

                <p className="font-open-sans italic text-gray-700 leading-relaxed mb-6 text-lg">
                  "{story.story}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
                      {story.team}
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 font-open-sans">
                    Verified Success Story
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Success Possible */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              What Makes Success Possible?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              The key factors that turn ordinary people into extraordinary entrepreneurs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Strong Support System
              </h3>
              <p className="font-open-sans text-gray-600 leading-relaxed">
                24/7 mentorship, training, and community support from day one. You're never alone on your journey.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Proven System
              </h3>
              <p className="font-open-sans text-gray-600 leading-relaxed">
                Time-tested business model with clear steps to success. Follow the system, get results.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Unlimited Potential
              </h3>
              <p className="font-open-sans text-gray-600 leading-relaxed">
                No income ceiling or geographic limitations. Your success is limited only by your commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Your Success Story Starts Today
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Join the ranks of successful entrepreneurs who've transformed their lives through Herbalife
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Get Started</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Complete our simple application and start your training immediately.
              </p>
              <Link
                to="/business-inquiry"
                className="bg-yellow-400 text-gray-800 px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-yellow-300 transition-colors inline-block"
              >
                Apply Now
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Join Community</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Connect with successful distributors and get mentorship from day one.
              </p>
              <Link
                to="/join-community"
                className="bg-white text-green-700 px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-gray-100 transition-colors inline-block"
              >
                Join Now
              </Link>
            </div>

            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <h3 className="text-xl font-montserrat font-bold mb-4">Learn More</h3>
              <p className="font-open-sans text-green-100 mb-4">
                Understand how our system works and what to expect on your journey.
              </p>
              <Link
                to="/how-it-works"
                className="bg-green-600 text-white px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors inline-block"
              >
                Learn More
              </Link>
            </div>
          </div>

          <div className="text-center">
            <p className="text-green-100 font-open-sans mb-6">
              Questions? Call us at +66 XX XXX XXXX or email info@senseofsiam.com
            </p>
            <div className="bg-yellow-400 text-gray-800 px-6 py-2 rounded-full font-montserrat font-bold text-sm inline-block">
              Authorized Herbalife Distributor
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStories;