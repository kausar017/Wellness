import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Trophy, Award, Zap, Heart, Shield, CheckCircle } from 'lucide-react';

const HeroCollection = () => {
  const heroProducts = [
    {
      name: "Formula 1 Healthy Meal",
      tagline: "Complete nutrition in every serving",
      description: "Our #1 bestselling nutritional shake that has transformed millions of lives worldwide. Get complete, balanced nutrition with delicious taste.",
      image: "https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=500&h=500",
      price: "฿1,250",
      savings: "Save ฿200",
      features: [
        "21 essential vitamins & minerals",
        "High-quality protein blend",
        "9 delicious flavors available",
        "Only 200 calories per serving",
        "Clinically tested formula"
      ],
      benefits: [
        "Weight management support",
        "Sustained energy throughout the day",
        "Supports lean muscle development",
        "Convenient meal replacement"
      ],
      rating: 4.9,
      reviews: 2847,
      badge: "Best Seller"
    },
    {
      name: "Herbal Tea Concentrate",
      tagline: "Natural energy boost",
      description: "Refreshing, low-calorie beverage that provides natural energy boost with antioxidant benefits. Perfect for any time of day.",
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=500&h=500",
      price: "฿950",
      savings: "Save ฿150",
      features: [
        "Natural caffeine from tea",
        "Powerful antioxidants",
        "Low calorie formula",
        "Multiple flavor options",
        "Easy to prepare"
      ],
      benefits: [
        "Natural energy without crash",
        "Supports metabolism",
        "Hydration with benefits",
        "Mental alertness support"
      ],
      rating: 4.8,
      reviews: 1923,
      badge: "Energy Boost"
    },
    {
      name: "Total Control",
      tagline: "Metabolism support",
      description: "Advanced metabolism support supplement with natural caffeine sources to help boost energy and support your wellness goals.",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=500&h=500",
      price: "฿1,100",
      savings: "Save ฿180",
      features: [
        "Natural caffeine sources",
        "Metabolism support blend",
        "Green tea extract",
        "Easy-to-take tablets",
        "Scientifically formulated"
      ],
      benefits: [
        "Supports healthy metabolism",
        "Provides sustained energy",
        "Appetite control support",
        "Enhanced focus and alertness"
      ],
      rating: 4.7,
      reviews: 1654,
      badge: "Metabolism"
    }
  ];

  const successStats = [
    { number: "5M+", label: "Lives Transformed", icon: <Heart className="h-6 w-6 text-red-500" /> },
    { number: "40+", label: "Years Trusted", icon: <Shield className="h-6 w-6 text-blue-500" /> },
    { number: "94%", label: "Customer Satisfaction", icon: <Star className="h-6 w-6 text-yellow-500" /> },
    { number: "90+", label: "Countries Worldwide", icon: <Trophy className="h-6 w-6 text-green-500" /> }
  ];

  const testimonials = [
    {
      name: "Maria S.",
      result: "Lost 30 lbs in 4 months",
      text: "Formula 1 changed my life! I have more energy, feel confident, and love the vanilla flavor.",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
    },
    {
      name: "James T.",
      result: "Gained lean muscle mass",
      text: "As a fitness enthusiast, these products give me the nutrition I need for my active lifestyle.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
    },
    {
      name: "Lisa K.",
      result: "More energy all day",
      text: "The Herbal Tea Concentrate is my daily go-to. Natural energy without the jitters!",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=100&h=100"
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
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/90 to-orange-600/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Trophy className="h-12 w-12 text-yellow-200 mr-4" />
            <span className="bg-yellow-200 text-yellow-800 px-6 py-2 rounded-full font-montserrat font-bold text-lg">
              #1 Best Sellers
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Our Most Popular Wellness Heroes
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            These are our top-performing products that have transformed thousands of lives
          </p>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {successStats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-center mb-3">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl font-montserrat font-bold text-gray-800">
                  {stat.number}
                </div>
                <div className="font-open-sans text-gray-600 text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hero Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Hero Collection
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              The products that started our wellness revolution
            </p>
          </div>

          <div className="space-y-16">
            {heroProducts.map((product, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <span className={`px-4 py-2 rounded-full text-sm font-montserrat font-bold ${
                      product.badge === 'Best Seller' ? 'bg-red-100 text-red-800' :
                      product.badge === 'Energy Boost' ? 'bg-green-100 text-green-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {product.badge}
                    </span>
                    <div className="flex items-center">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                      <span className="ml-2 font-open-sans text-sm text-gray-600">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-montserrat font-bold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="text-xl font-playfair italic text-green-600">
                    {product.tagline}
                  </p>
                  <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-montserrat font-bold text-gray-800 mb-3 flex items-center">
                        <Zap className="h-5 w-5 text-yellow-500 mr-2" />
                        Key Features
                      </h4>
                      <ul className="space-y-2">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start">
                            <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                            <span className="font-open-sans text-sm text-gray-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-montserrat font-bold text-gray-800 mb-3 flex items-center">
                        <Heart className="h-5 w-5 text-red-500 mr-2" />
                        Benefits
                      </h4>
                      <ul className="space-y-2">
                        {product.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <Star className="h-4 w-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                            <span className="font-open-sans text-sm text-gray-600">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl">
                    <div>
                      <div className="flex items-baseline">
                        <span className="text-3xl font-montserrat font-bold text-green-600">
                          {product.price}
                        </span>
                        <span className="ml-3 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
                          {product.savings}
                        </span>
                      </div>
                      <p className="font-open-sans text-sm text-green-700 mt-1">
                        Limited time offer
                      </p>
                    </div>
                    <button className="bg-green-600 text-white px-8 py-3 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105">
                      Order Now
                    </button>
                  </div>
                </div>

                <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="relative bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 shadow-2xl">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-96 object-cover rounded-2xl shadow-lg"
                    />
                    <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-800 p-4 rounded-2xl shadow-lg">
                      <Award className="h-8 w-8" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Real Results from Real People
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              See how our Hero Collection has transformed lives
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-montserrat font-bold text-gray-800">{testimonial.name}</h3>
                    <p className="text-green-600 font-open-sans font-semibold text-sm">{testimonial.result}</p>
                  </div>
                </div>
                <p className="font-playfair italic text-gray-700 text-lg leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex mt-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why These Products Work */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold mb-12">
            Why Our Hero Products Lead the Industry
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-montserrat font-bold mb-4">Science-Backed</h3>
              <p className="font-open-sans text-green-100">
                Every formula is developed with rigorous scientific research and clinical testing
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-montserrat font-bold mb-4">Quality Assured</h3>
              <p className="font-open-sans text-green-100">
                Manufactured in state-of-the-art facilities with the highest quality standards
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-montserrat font-bold mb-4">Proven Results</h3>
              <p className="font-open-sans text-green-100">
                Millions of satisfied customers worldwide trust our products for their wellness goals
              </p>
            </div>
          </div>

          <Link
            to="/general-inquiry"
            className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg transform hover:scale-105"
          >
            Get Personalized Recommendations
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Join the Hero Collection Success Stories?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Start your transformation today with our most trusted and effective products
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/general-inquiry"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Get Started Today
            </Link>
            <Link
              to="/business-inquiry"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Join Our Business
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroCollection;