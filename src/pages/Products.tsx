import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Dumbbell, Droplets, Heart, Star, Zap, Award } from 'lucide-react';

const Products = () => {
  const categories = [
    {
      icon: <Zap className="h-12 w-12 text-green-600" />,
      title: "Nutritional Shakes & Supplements",
      description: "Complete nutrition solutions for optimal health and energy",
      image: "https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/hero-collection",
      gradient: "from-green-400 to-green-600"
    },
    {
      icon: <Droplets className="h-12 w-12 text-blue-600" />,
      title: "Skincare & Beauty",
      description: "Botanical skincare for radiant, healthy skin",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/skincare",
      gradient: "from-blue-400 to-blue-600"
    },
    {
      icon: <Dumbbell className="h-12 w-12 text-orange-600" />,
      title: "Sports & Fitness",
      description: "Performance nutrition for active lifestyles",
      image: "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/hero-collection",
      gradient: "from-orange-400 to-orange-600"
    },
    {
      icon: <Leaf className="h-12 w-12 text-emerald-600" />,
      title: "Herbal Concentrates",
      description: "Natural energy and antioxidant support",
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/hero-collection",
      gradient: "from-emerald-400 to-emerald-600"
    },
    {
      icon: <Heart className="h-12 w-12 text-pink-600" />,
      title: "Weight Management",
      description: "Healthy weight management solutions",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/hero-collection",
      gradient: "from-pink-400 to-pink-600"
    },
    {
      icon: <Star className="h-12 w-12 text-purple-600" />,
      title: "Spa & Body Care",
      description: "Luxury spa experience at home",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=600&h=400",
      link: "/spa-body-care",
      gradient: "from-purple-400 to-purple-600"
    }
  ];

  const featuredProducts = [
    {
      name: "Formula 1 Healthy Meal",
      description: "Complete nutrition shake with 9 delicious flavors",
      price: "฿1,250",
      image: "https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      benefits: ["21 essential vitamins", "High protein", "Low calories"]
    },
    {
      name: "Herbal Tea Concentrate",
      description: "Natural energy boost with antioxidants",
      price: "฿950",
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      benefits: ["Natural caffeine", "Antioxidant rich", "Low calorie"]
    },
    {
      name: "Total Control",
      description: "Metabolism and energy support supplement",
      price: "฿1,100",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=300&h=300",
      benefits: ["Boosts metabolism", "Natural energy", "Appetite control"]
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
            Premium Herbalife Wellness Solutions
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Discover our carefully curated collection of nutrition, skincare, and wellness products
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Product Categories
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Explore our comprehensive range of wellness solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-80`}></div>
                  <div className="absolute top-4 left-4 bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                    {category.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                    {category.description}
                  </p>
                  <div className="flex items-center text-green-600 font-montserrat font-semibold">
                    Explore Products
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Featured Products
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Our most popular wellness solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-full h-48 bg-gray-100 rounded-xl mb-6 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-montserrat font-bold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="font-open-sans text-gray-600">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.benefits.map((benefit, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-open-sans">
                        {benefit}
                      </span>
                    ))}
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                    <span className="text-2xl font-montserrat font-bold text-green-600">
                      {product.price}
                    </span>
                    <button className="bg-green-600 text-white px-6 py-2 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Products */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Why Choose Herbalife Products?
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Backed by science, proven by results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Science-Based</h3>
              <p className="font-open-sans text-green-100 text-sm">Formulated by leading nutrition scientists</p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Quality Assured</h3>
              <p className="font-open-sans text-green-100 text-sm">Rigorous testing and quality control</p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Proven Results</h3>
              <p className="font-open-sans text-green-100 text-sm">Millions of satisfied customers worldwide</p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Natural Ingredients</h3>
              <p className="font-open-sans text-green-100 text-sm">Botanical and natural ingredient focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Transform Your Health?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Get personalized product recommendations and support from our wellness experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/general-inquiry"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Get Product Consultation
            </Link>
            <Link
              to="/hero-collection"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Shop Hero Collection
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;