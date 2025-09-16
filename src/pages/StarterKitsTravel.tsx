import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Heart, Star, CheckCircle, ShoppingBag } from 'lucide-react';

const StarterKitsTravel = () => {
  const beginnerKits = [
    {
      name: "Wellness Starter Kit",
      price: "฿2,450",
      originalPrice: "฿2,950",
      savings: "Save ฿500",
      description: "Perfect for first-time customers wanting to try our core wellness products",
      image: "https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      includes: [
        "Formula 1 Healthy Meal (15 servings)",
        "Herbal Tea Concentrate (30 servings)",
        "Herbal Aloe Concentrate (30 servings)",
        "Welcome guide and recipe booklet"
      ],
      benefits: [
        "Complete nutrition solution",
        "Natural energy boost",
        "Digestive wellness support",
        "Easy-to-follow instructions"
      ],
      perfectFor: "New customers exploring wellness"
    },
    {
      name: "Skincare Starter Set",
      price: "฿1,850",
      originalPrice: "฿2,200",
      savings: "Save ฿350",
      description: "Begin your skincare journey with our most popular anti-aging essentials",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      includes: [
        "Herbalife SKIN Polishing Citrus Cleanser",
        "Herbalife SKIN Soothing Aloe Toner",
        "Herbalife SKIN Firming Eye Gel",
        "Skincare routine guide"
      ],
      benefits: [
        "Gentle daily cleansing",
        "Hydration and balance",
        "Anti-aging eye treatment",
        "Professional-grade results"
      ],
      perfectFor: "Those starting their skincare routine"
    },
    {
      name: "Family Wellness Pack",
      price: "฿3,250",
      originalPrice: "฿3,800",
      savings: "Save ฿550",
      description: "Comprehensive wellness solution for the whole family",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      includes: [
        "Formula 1 Healthy Meal (30 servings)",
        "Herbal Tea Concentrate (60 servings)",
        "Herbal Aloe Concentrate (60 servings)",
        "Total Control (30 servings)",
        "Family wellness guide"
      ],
      benefits: [
        "Shared family nutrition",
        "Multiple flavor options",
        "Metabolism support",
        "Digestive health for all"
      ],
      perfectFor: "Families prioritizing health together"
    }
  ];

  const travelProducts = [
    {
      name: "Travel-Sized Formula 1",
      size: "7 servings",
      price: "฿375",
      description: "Perfect for short trips and trying the product",
      image: "https://images.pexels.com/photos/4198930/pexels-photo-4198930.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
      features: ["Lightweight packaging", "No refrigeration needed", "Easy to carry"]
    },
    {
      name: "Herbal Tea Concentrate Mini",
      size: "15 servings",
      price: "฿225",
      description: "Natural energy boost for your journeys",
      image: "https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
      features: ["Compact bottle", "Long shelf life", "Refreshing anytime"]
    },
    {
      name: "Herbal Aloe Travel Size",
      size: "15 servings",
      price: "฿275",
      description: "Digestive wellness on the go",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=200&h=200",
      features: ["Travel-friendly", "Natural ingredients", "Easy mixing"]
    }
  ];

  const giftPackages = [
    {
      name: "Luxury Wellness Gift Box",
      price: "฿4,250",
      description: "Premium gift for someone special starting their wellness journey",
      includes: ["Complete starter kit", "Luxury packaging", "Personalized note card", "Gift wrapping"],
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=300&h=300"
    },
    {
      name: "Birthday Wellness Package",
      price: "฿2,850",
      description: "Celebrate with health and vitality",
      includes: ["Skincare essentials", "Nutrition samples", "Wellness guide", "Birthday card"],
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=300&h=300"
    },
    {
      name: "Thank You Wellness Gift",
      price: "฿1,950",
      description: "Express gratitude with the gift of health",
      includes: ["Herbal tea collection", "Wellness booklet", "Thank you card"],
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=300&h=300"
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
            Starter Kits & Travel
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Perfect packages for beginning your wellness journey or maintaining it on the go
          </p>
        </div>
      </section>

      {/* Beginner-Friendly Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Beginner-Friendly Packages
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Start your wellness journey with confidence using our carefully curated starter kits
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {beginnerKits.map((kit, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="relative">
                  <img
                    src={kit.image}
                    alt={kit.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-montserrat font-bold">
                    {kit.savings}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-2">
                    {kit.name}
                  </h3>
                  <p className="font-open-sans text-gray-600 mb-4">
                    {kit.description}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-montserrat font-bold text-green-600">
                        {kit.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {kit.originalPrice}
                      </span>
                    </div>
                    <span className="text-sm font-open-sans text-green-600 font-semibold">
                      {kit.perfectFor}
                    </span>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Includes:</h4>
                    <ul className="space-y-2">
                      {kit.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Benefits:</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {kit.benefits.map((benefit, idx) => (
                        <div key={idx} className="bg-green-50 text-green-800 px-3 py-2 rounded-lg text-sm font-open-sans">
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-green-600 text-white py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Convenience */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Travel Convenience
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Maintain your wellness routine wherever your adventures take you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {travelProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <Plane className="h-8 w-8 text-blue-600" />
                    <div>
                      <h3 className="font-montserrat font-bold text-gray-800">
                        {product.name}
                      </h3>
                      <p className="text-sm font-open-sans text-gray-600">
                        {product.size}
                      </p>
                    </div>
                  </div>
                  <span className="text-xl font-montserrat font-bold text-green-600">
                    {product.price}
                  </span>
                </div>

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />

                <p className="font-open-sans text-gray-600 mb-4">
                  {product.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-blue-600 text-white py-2 rounded-full font-montserrat font-semibold hover:bg-blue-700 transition-colors text-sm">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          {/* Travel Tips */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 text-white text-center">
            <Plane className="h-16 w-16 mx-auto mb-4 text-blue-200" />
            <h3 className="text-2xl font-montserrat font-bold mb-4">
              Travel Tips for Wellness
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="font-montserrat font-semibold mb-2">Pack Smart</h4>
                <p className="font-open-sans text-blue-100 text-sm">
                  Choose travel-sized products that fit TSA guidelines and last your entire trip.
                </p>
              </div>
              <div>
                <h4 className="font-montserrat font-semibold mb-2">Stay Consistent</h4>
                <p className="font-open-sans text-blue-100 text-sm">
                  Maintain your wellness routine even when traveling to avoid jet lag and fatigue.
                </p>
              </div>
              <div>
                <h4 className="font-montserrat font-semibold mb-2">Local Adaptation</h4>
                <p className="font-open-sans text-blue-100 text-sm">
                  Use our products to support digestion when trying new cuisines abroad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Packages */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Thoughtful Gift Packages
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Share the gift of wellness with beautifully packaged presents for every occasion
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {giftPackages.map((gift, index) => (
              <div key={index} className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <Heart className="h-12 w-12 text-pink-600 mx-auto mb-4" />
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="w-24 h-24 object-cover rounded-lg mx-auto mb-4"
                  />
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                    {gift.name}
                  </h3>
                  <p className="font-open-sans text-gray-600 mb-4">
                    {gift.description}
                  </p>
                  <div className="text-2xl font-montserrat font-bold text-pink-600 mb-4">
                    {gift.price}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Includes:</h4>
                  <ul className="space-y-2">
                    {gift.includes.map((item, idx) => (
                      <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                        <Star className="h-4 w-4 text-pink-600 mr-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-pink-600 text-white py-3 rounded-full font-montserrat font-semibold hover:bg-pink-700 transition-colors">
                  Order Gift Package
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Start Your Wellness Journey Today
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Whether you're new to wellness or maintaining your routine, we have the perfect package for you
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/products"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg flex items-center"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Browse All Products
            </Link>
            <Link
              to="/general-inquiry"
              className="bg-white text-green-700 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Get Personalized Recommendations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StarterKitsTravel;