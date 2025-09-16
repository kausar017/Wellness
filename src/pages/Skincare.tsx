import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Droplets, Leaf, Shield, Clock, Heart } from 'lucide-react';

const Skincare = () => {
  const products = [
    {
      name: "Daily Facial Cleanser",
      description: "Gentle cleansing with botanical extracts",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Removes impurities", "Maintains pH balance", "Suitable for all skin types"],
      keyIngredients: "Aloe vera, chamomile, green tea"
    },
    {
      name: "Hydrating Toner",
      description: "Refreshing toner that balances and hydrates",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Balances skin pH", "Provides hydration", "Prepares skin for moisturizer"],
      keyIngredients: "Rose water, hyaluronic acid, witch hazel"
    },
    {
      name: "Anti-Aging Serum",
      description: "Advanced formula for youthful, radiant skin",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Reduces fine lines", "Improves skin texture", "Boosts collagen production"],
      keyIngredients: "Vitamin C, retinol, peptides"
    },
    {
      name: "Moisturizing Cream",
      description: "Rich, nourishing cream for all-day hydration",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["24-hour hydration", "Non-greasy formula", "Anti-aging properties"],
      keyIngredients: "Shea butter, jojoba oil, vitamin E"
    },
    {
      name: "Sun Protection",
      description: "Broad spectrum SPF 30 with antioxidants",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["UV protection", "Prevents premature aging", "Lightweight formula"],
      keyIngredients: "Zinc oxide, vitamin E, green tea extract"
    },
    {
      name: "Night Repair Complex",
      description: "Intensive overnight treatment for skin renewal",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Overnight repair", "Cell regeneration", "Intensive hydration"],
      keyIngredients: "Ceramides, niacinamide, botanical oils"
    }
  ];

  const benefits = [
    {
      icon: <Droplets className="h-8 w-8 text-blue-600" />,
      title: "Clinically Tested Formulas",
      description: "All products undergo rigorous clinical testing for safety and efficacy"
    },
    {
      icon: <Leaf className="h-8 w-8 text-green-600" />,
      title: "Natural Botanical Ingredients",
      description: "Harness the power of nature with carefully selected botanical extracts"
    },
    {
      icon: <Shield className="h-8 w-8 text-purple-600" />,
      title: "Suitable for All Skin Types",
      description: "Gentle formulations designed to work with every skin type"
    },
    {
      icon: <Clock className="h-8 w-8 text-orange-600" />,
      title: "Visible Results in 30 Days",
      description: "See noticeable improvements in skin texture and appearance"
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
        <div className="absolute inset-0 bg-gradient-to-r from-orange-100/95 to-pink-50/90"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-gray-800 mb-6">
            Nourish Your Skin Naturally
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our skincare collection combines botanical ingredients with advanced science for radiant, healthy skin
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-playfair font-bold text-gray-800 mb-6">
            Skincare That Transforms
          </h2>
          <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
            Discover the perfect balance between nature and science. Our carefully formulated skincare products 
            are designed to nourish, protect, and enhance your skin's natural beauty while addressing your 
            specific skin concerns with gentle yet effective ingredients.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Why Choose Our Skincare?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Science-backed benefits for healthier skin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mx-auto mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-4">
                  {benefit.title}
                </h3>
                <p className="font-open-sans text-gray-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Complete Skincare Collection
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Everything you need for a comprehensive skincare routine
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="w-full h-48 bg-white rounded-xl mb-6 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                
                <div className="space-y-4">
                  <h3 className="text-xl font-playfair font-bold text-gray-800">
                    {product.name}
                  </h3>
                  <p className="font-open-sans text-gray-600">
                    {product.description}
                  </p>
                  
                  <div>
                    <h4 className="font-montserrat font-semibold text-gray-800 mb-2">Key Benefits:</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.benefits.map((benefit, idx) => (
                        <span key={idx} className="bg-white/80 text-gray-700 px-3 py-1 rounded-full text-xs font-open-sans">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-orange-200">
                    <p className="font-open-sans text-sm text-gray-600">
                      <span className="font-semibold">Key Ingredients:</span> {product.keyIngredients}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skincare Routine */}
      <section className="py-20 bg-gradient-to-r from-pink-100 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Your Daily Skincare Routine
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Follow these simple steps for radiant, healthy skin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Morning Routine */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-yellow-100 p-3 rounded-full mr-4">
                  <Star className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold text-gray-800">Morning Routine</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">1</span>
                  <div>
                    <p className="font-montserrat font-semibold">Daily Facial Cleanser</p>
                    <p className="font-open-sans text-sm text-gray-600">Gentle morning cleanse</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">2</span>
                  <div>
                    <p className="font-montserrat font-semibold">Hydrating Toner</p>
                    <p className="font-open-sans text-sm text-gray-600">Balance and prep skin</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">3</span>
                  <div>
                    <p className="font-montserrat font-semibold">Anti-Aging Serum</p>
                    <p className="font-open-sans text-sm text-gray-600">Target specific concerns</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-yellow-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">4</span>
                  <div>
                    <p className="font-montserrat font-semibold">Sun Protection</p>
                    <p className="font-open-sans text-sm text-gray-600">Essential UV protection</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Evening Routine */}
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <div className="bg-purple-100 p-3 rounded-full mr-4">
                  <Heart className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-2xl font-montserrat font-bold text-gray-800">Evening Routine</h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start">
                  <span className="bg-purple-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">1</span>
                  <div>
                    <p className="font-montserrat font-semibold">Daily Facial Cleanser</p>
                    <p className="font-open-sans text-sm text-gray-600">Remove day's impurities</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-purple-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">2</span>
                  <div>
                    <p className="font-montserrat font-semibold">Hydrating Toner</p>
                    <p className="font-open-sans text-sm text-gray-600">Refresh and balance</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-purple-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">3</span>
                  <div>
                    <p className="font-montserrat font-semibold">Night Repair Complex</p>
                    <p className="font-open-sans text-sm text-gray-600">Intensive overnight treatment</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="bg-purple-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1">4</span>
                  <div>
                    <p className="font-montserrat font-semibold">Moisturizing Cream</p>
                    <p className="font-open-sans text-sm text-gray-600">Lock in hydration</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Start Your Skincare Transformation
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Get personalized skincare recommendations from our beauty experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/general-inquiry"
              className="bg-gradient-to-r from-pink-500 to-orange-500 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:from-pink-600 hover:to-orange-600 transition-colors shadow-lg"
            >
              Get Skin Consultation
            </Link>
            <Link
              to="/products"
              className="border-2 border-pink-500 text-pink-500 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-pink-500 hover:text-white transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skincare;