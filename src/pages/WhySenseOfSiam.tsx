import React from 'react';
import { Link } from 'react-router-dom';
import { Users, Award, TrendingUp, Heart, Star, CheckCircle } from 'lucide-react';

const WhySenseOfSiam = () => {
  const uniqueSellingPoints = [
    {
      title: "Thai Wellness Integration",
      subtitle: "Ancient Wisdom Meets Modern Nutrition",
      content: "We uniquely blend traditional Thai wellness practices with scientifically-proven Herbalife products. Our approach incorporates Thai massage principles, herbal wisdom, and mindfulness practices into your wellness journey.",
      icon: <Heart className="h-12 w-12 text-green-600" />,
      benefits: [
        "Traditional Thai herbal knowledge",
        "Modern nutritional science",
        "Cultural wellness understanding",
        "Holistic health approach"
      ]
    },
    {
      title: "Personalized Approach",
      subtitle: "Your Journey, Your Pace, Your Goals",
      content: "Unlike generic wellness programs, we provide personalized consultations, customized product recommendations, and one-on-one support tailored to your specific health goals and lifestyle.",
      icon: <Users className="h-12 w-12 text-blue-600" />,
      benefits: [
        "Personal wellness consultations",
        "Customized product plans",
        "One-on-one support",
        "Flexible goal setting"
      ]
    },
    {
      title: "Proven Track Record",
      subtitle: "Results You Can Trust",
      content: "With over 50 successful distributor businesses and hundreds of satisfied customers, our track record speaks for itself. We have the experience and expertise to guide your success.",
      icon: <Award className="h-12 w-12 text-purple-600" />,
      benefits: [
        "50+ successful distributors",
        "98% customer satisfaction",
        "Proven business model",
        "Long-term success stories"
      ]
    },
    {
      title: "Comprehensive Support System",
      subtitle: "Support That Never Stops",
      content: "From initial consultation to ongoing business coaching, we provide 24/7 support through our community network, training programs, and mentorship initiatives.",
      icon: <TrendingUp className="h-12 w-12 text-orange-600" />,
      benefits: [
        "24/7 community support",
        "Ongoing training programs",
        "Business mentorship",
        "Continuous education"
      ]
    },
    {
      title: "Cultural Understanding",
      subtitle: "We Understand the Thai Market",
      content: "As locals, we understand Thai culture, dietary preferences, and wellness needs. Our programs are designed specifically for the Thai market and lifestyle.",
      icon: <Star className="h-12 w-12 text-emerald-600" />,
      benefits: [
        "Local market expertise",
        "Cultural understanding",
        "Thai lifestyle adaptation",
        "Regional specialization"
      ]
    }
  ];

  const successStatistics = [
    { label: "Customer Satisfaction", value: "98%", description: "customer satisfaction rate" },
    { label: "Business Success", value: "85%", description: "achieve first rank within 90 days" },
    { label: "Community Growth", value: "300%", description: "growth in community size" },
    { label: "Product Results", value: "15-30 days", description: "average visible results" }
  ];

  const customerQuotes = [
    {
      quote: "The personalized approach made all the difference",
      author: "Sarah, Bangkok",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150"
    },
    {
      quote: "Finally found products that work for Asian skin",
      author: "Ploy, Chiang Mai",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150"
    },
    {
      quote: "The business opportunity changed my family's future",
      author: "Somchai, Phuket",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150"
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
            Why Choose Sense of Siam?
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Discover what makes us different in the wellness industry
          </p>
        </div>
      </section>

      {/* USP Sections */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {uniqueSellingPoints.map((usp, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-2xl">
                      {usp.icon}
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-montserrat font-bold text-gray-800">
                        {usp.title}
                      </h2>
                      <p className="text-xl font-open-sans text-green-600 font-semibold">
                        {usp.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                    {usp.content}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {usp.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="font-open-sans text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-8 h-80 flex items-center justify-center">
                    <div className="text-center">
                      {usp.icon}
                      <h3 className="text-2xl font-montserrat font-bold text-gray-800 mt-4">
                        {usp.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Statistics */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Proven Results & Success
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Our track record speaks for itself with measurable success across all areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {successStatistics.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="text-4xl font-montserrat font-bold text-yellow-400 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-xl font-montserrat font-bold mb-2">
                    {stat.label}
                  </div>
                  <p className="font-open-sans text-green-100 text-sm">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Quotes */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Real experiences from real people who've chosen Sense of Siam
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {customerQuotes.map((quote, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <img
                    src={quote.image}
                    alt={quote.author}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <p className="font-montserrat font-semibold text-gray-800">
                      {quote.author}
                    </p>
                  </div>
                </div>
                <blockquote className="text-lg font-playfair italic text-gray-700 leading-relaxed mb-4">
                  "{quote.quote}"
                </blockquote>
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

      {/* Guarantees & Commitments */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Our Commitments to You
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              We stand behind our products and services with unwavering guarantees
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                30-Day Money-Back Guarantee
              </h3>
              <p className="font-open-sans text-gray-600">
                Not satisfied with your products? Get a full refund within 30 days, no questions asked.
              </p>
            </div>

            <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8">
              <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                Free Initial Consultation
              </h3>
              <p className="font-open-sans text-gray-600">
                Complimentary wellness assessment and personalized product recommendations.
              </p>
            </div>

            <div className="text-center bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8">
              <Award className="h-16 w-16 text-purple-600 mx-auto mb-4" />
              <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                90-Day Success Support
              </h3>
              <p className="font-open-sans text-gray-600">
                Ongoing coaching and support to ensure your wellness and business success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Ready to Experience the Sense of Siam Difference?
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Join hundreds of satisfied customers and successful distributors who chose Sense of Siam for their wellness journey
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/hero-collection"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Shop Premium Products
            </Link>
            <Link
              to="/business-inquiry"
              className="bg-white text-green-700 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Start Your Business
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhySenseOfSiam;