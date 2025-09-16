import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, TrendingUp, Heart, Star } from 'lucide-react';

const Home = () => {
  const testimonials = [
    {
      name: "Sarah L.",
      age: 35,
      type: "customer",
      text: "These products changed my skin completely. In just 3 months, I look 10 years younger!",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "Before/After Results"
    },
    {
      name: "Mike T.",
      location: "Bangkok",
      type: "distributor",
      text: "I've built a 6-figure business with Sense of Siam. The support and products are incredible!",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "฿85,000/month"
    },
    {
      name: "Lisa K.",
      age: 42,
      type: "customer",
      text: "Lost 25 lbs and gained so much confidence. Thank you Sense of Siam!",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "25 lbs lost"
    }
  ];

  const features = [
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Flexible Schedule",
      description: "Work on your own terms with complete schedule flexibility"
    },
    {
      icon: <Award className="h-8 w-8 text-green-600" />,
      title: "Proven System",
      description: "Time-tested business model with global success track record"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Ongoing Support",
      description: "Comprehensive training and mentorship every step of the way"
    },
    {
      icon: <Heart className="h-8 w-8 text-green-600" />,
      title: "Unlimited Potential",
      description: "No ceiling on your earnings or personal growth opportunities"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080")'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-700/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold mb-6 leading-tight">
            Transform Your Wellness Journey with 
            <span className="text-yellow-400"> Sense of Siam</span>
          </h1>
          <p className="text-xl md:text-2xl font-open-sans mb-8 leading-relaxed">
            Premium Herbalife nutrition and wellness products for a healthier, more vibrant you
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/hero-collection"
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:from-yellow-500 hover:to-yellow-600 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
            >
              Shop Now
            </Link>
            <Link
              to="/join-community"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-white hover:text-green-800 transition-all duration-300"
            >
              Join Our Community
            </Link>
          </div>
        </div>
      </section>

      {/* About Snapshot Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800">
                Your Wellness Partners
              </h2>
              <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                At Sense of Siam, we believe wellness is a journey, not a destination. Our carefully curated 
                Herbalife products combined with personalized support help you achieve your health and fitness goals.
              </p>
              <Link
                to="/our-story"
                className="inline-flex items-center text-green-600 font-montserrat font-semibold hover:text-green-700 transition-colors group"
              >
                Learn Our Story
                <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Wellness consultation"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Highlights Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Featured Wellness Solutions
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Discover our most popular products that transform lives every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
              <div className="h-64 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Formula 1 Shake"
                  className="w-48 h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                  Formula 1 Nutritional Shake
                </h3>
                <p className="text-gray-600 font-open-sans">
                  Complete nutrition in every sip with essential vitamins, minerals, and protein
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
              <div className="h-64 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Herbal Tea"
                  className="w-48 h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                  Herbal Tea Concentrate
                </h3>
                <p className="text-gray-600 font-open-sans">
                  Natural energy boost with antioxidant-rich botanical ingredients
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 group">
              <div className="h-64 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Skincare Products"
                  className="w-48 h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                  Skin Care Collection
                </h3>
                <p className="text-gray-600 font-open-sans">
                  Nourish your skin naturally with botanical and science-based formulas
                </p>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/products"
              className="inline-flex items-center bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Explore All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Business Opportunity Teaser */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold">
                Earn with Sense of Siam
              </h2>
              <p className="text-xl font-open-sans leading-relaxed">
                Turn your passion for wellness into a thriving business. Join thousands of entrepreneurs 
                who've found financial freedom through Herbalife.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="font-montserrat font-semibold text-lg">{feature.title}</h3>
                      <p className="text-green-100 font-open-sans text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                to="/business-opportunity"
                className="inline-flex items-center bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-xl transform hover:scale-105"
              >
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Business opportunity"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wellness Lifestyle Blog */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Wellness Wisdom
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Tips, insights, and inspiration for your wellness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Morning Rituals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3">
                  5 Morning Rituals for Radiant Skin
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                  Start your day with these simple yet powerful morning routines that will transform your skin health and boost your natural glow.
                </p>
                <Link
                  to="/wellness-lifestyle"
                  className="inline-flex items-center text-green-600 font-montserrat font-semibold hover:text-green-700 transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Thai Wellness"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3">
                  Thai Wellness Secrets for Modern Life
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                  Discover ancient Thai wellness practices that complement modern nutrition and help you achieve holistic health and balance.
                </p>
                <Link
                  to="/wellness-lifestyle"
                  className="inline-flex items-center text-green-600 font-montserrat font-semibold hover:text-green-700 transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <img
                  src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
                  alt="Home Spa"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3">
                  Building Your Home Spa Experience
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                  Transform your bathroom into a luxurious spa sanctuary with our expert tips and product recommendations for ultimate relaxation.
                </p>
                <Link
                  to="/wellness-lifestyle"
                  className="inline-flex items-center text-green-600 font-montserrat font-semibold hover:text-green-700 transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/wellness-lifestyle"
              className="inline-flex items-center bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Explore All Articles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Success Stories
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Real results from our wellness community
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 font-playfair italic text-lg mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <div className="font-montserrat font-semibold text-gray-800">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-gray-600 font-open-sans">
                        {testimonial.age ? `${testimonial.age} years old` : testimonial.location}
                      </div>
                      <div className="text-xs text-green-600 font-montserrat font-semibold uppercase tracking-wide">
                        {testimonial.type === 'distributor' ? 'Distributor' : 'Customer'}
                      </div>
                    </div>
                  </div>
                  <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold text-center">
                    {testimonial.indicator}
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Navigation Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === 0 ? 'bg-green-600' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  onClick={() => {/* Carousel navigation logic would go here */}}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-montserrat font-bold mb-6">
              Ready to Transform Your Life?
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto leading-relaxed">
              Whether you want premium wellness products or a thriving business opportunity, we're here to support your journey every step of the way.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - For Customers */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h3 className="text-3xl font-montserrat font-bold mb-6">Shop Premium Products</h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">Authorized Herbalife Products</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">Fast, Secure Shipping</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">30-Day Money-Back Guarantee</span>
                </li>
              </ul>
              <Link
                to="/hero-collection"
                className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
              >
                Start Shopping
              </Link>
            </div>

            {/* Right Side - For Distributors */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
              <h3 className="text-3xl font-montserrat font-bold mb-6">Start Your Business</h3>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">Proven Business Model</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">Complete Training & Support</span>
                </li>
                <li className="flex items-center">
                  <div className="bg-yellow-400 rounded-full p-1 mr-3">
                    <div className="w-2 h-2 bg-gray-800 rounded-full"></div>
                  </div>
                  <span className="font-open-sans">Unlimited Income Potential</span>
                </li>
              </ul>
              <Link
                to="/business-inquiry"
                className="inline-block bg-white text-green-700 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                Join Our Team
              </Link>
            </div>
          </div>

          {/* Bottom Elements */}
          <div className="text-center mt-12">
            <p className="text-green-100 font-open-sans mb-6">
              Questions? Call us at +66 XX XXX XXXX or email info@senseofsiam.com
            </p>
            <div className="flex justify-center space-x-6 mb-6">
              {/* Social Media Icons */}
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">F</span>
                </div>
              </a>
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">I</span>
                </div>
              </a>
              <a href="#" className="text-white hover:text-yellow-400 transition-colors">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold">L</span>
                </div>
              </a>
            </div>
            <div className="bg-yellow-400 text-gray-800 px-6 py-2 rounded-full font-montserrat font-bold text-sm inline-block">
              Authorized Herbalife Distributor
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;