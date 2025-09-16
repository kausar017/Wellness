import React from 'react';
import { Link } from 'react-router-dom';
import { Droplets, Flower, Sparkles, Heart, Leaf, Star } from 'lucide-react';

const SpaBodyCare = () => {
  const products = [
    {
      name: "Exfoliating Body Scrub",
      description: "Gentle exfoliation with natural sea salt and botanical oils",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Removes dead skin", "Improves circulation", "Smooth texture"],
      spaRitual: "Use 2-3 times weekly in shower with circular motions"
    },
    {
      name: "Nourishing Body Lotion",
      description: "Rich, hydrating formula with shea butter and vitamin E",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["24-hour hydration", "Non-greasy formula", "Silky soft skin"],
      spaRitual: "Apply daily after shower while skin is still damp"
    },
    {
      name: "Relaxing Bath Salts",
      description: "Aromatherapy bath salts with lavender and eucalyptus",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Stress relief", "Muscle relaxation", "Improved sleep"],
      spaRitual: "Add 2-3 tablespoons to warm bath water"
    },
    {
      name: "Essential Oil Blends",
      description: "Thai-inspired aromatherapy oils for mind and body wellness",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Aromatherapy benefits", "Mood enhancement", "Natural ingredients"],
      spaRitual: "Use in diffuser or add few drops to bath"
    },
    {
      name: "Massage Oils",
      description: "Premium massage oils with therapeutic botanicals",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Deep relaxation", "Muscle tension relief", "Skin nourishment"],
      spaRitual: "Warm between hands before gentle massage application"
    },
    {
      name: "Detox Body Wrap",
      description: "Purifying body treatment with mineral-rich ingredients",
      image: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=400&h=400",
      benefits: ["Skin detoxification", "Improved firmness", "Radiant glow"],
      spaRitual: "Apply, wrap for 20 minutes, then rinse with warm water"
    }
  ];

  const spaBenefits = [
    {
      icon: <Heart className="h-8 w-8 text-pink-600" />,
      title: "Stress Relief & Relaxation",
      description: "Transform your bathroom into a tranquil spa sanctuary"
    },
    {
      icon: <Droplets className="h-8 w-8 text-blue-600" />,
      title: "Improved Skin Texture",
      description: "Nourish and rejuvenate your skin with premium ingredients"
    },
    {
      icon: <Sparkles className="h-8 w-8 text-purple-600" />,
      title: "Enhanced Well-being",
      description: "Boost your mood and energy with therapeutic aromatherapy"
    },
    {
      icon: <Flower className="h-8 w-8 text-green-600" />,
      title: "Thai-Inspired Aromatherapy",
      description: "Ancient wellness traditions meet modern luxury"
    }
  ];

  const spaRoutines = [
    {
      title: "Weekend Spa Ritual",
      duration: "2-3 Hours",
      steps: [
        "Start with a warm aromatic bath with bath salts",
        "Exfoliate with body scrub in gentle circles", 
        "Apply detox body wrap for 20 minutes",
        "Finish with nourishing body lotion",
        "Diffuse essential oils for continued aromatherapy"
      ],
      mood: "Complete rejuvenation and relaxation"
    },
    {
      title: "Daily Wellness Routine",
      duration: "15-20 Minutes",
      steps: [
        "Morning: Light body lotion application",
        "Evening: Relaxing bath with essential oils",
        "Weekly: Full body exfoliation",
        "Monthly: Professional massage oil treatment"
      ],
      mood: "Consistent self-care and wellness"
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
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-gray-800 mb-6">
            Luxury Spa Experience at Home
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Transform your daily routine into a spa-like ritual with our premium body care collection
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-playfair font-bold text-gray-800 mb-6">
            Indulge in Thai-Inspired Wellness
          </h2>
          <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
            Our spa and body care collection draws inspiration from traditional Thai wellness practices, 
            combining ancient aromatherapy wisdom with modern luxury. Each product is carefully formulated 
            to provide a multi-sensory experience that nurtures both body and mind.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Spa Benefits for Mind & Body
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Experience the transformative power of premium spa treatments
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {spaBenefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-100 to-pink-100 rounded-2xl mx-auto mb-6 group-hover:scale-110 transition-transform">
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

      {/* Products Collection */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Complete Spa Collection
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Everything you need for the ultimate at-home spa experience
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group border border-orange-100">
                <div className="w-full h-48 bg-white rounded-xl mb-6 overflow-hidden shadow-md">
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
                    <h4 className="font-montserrat font-semibold text-gray-800 mb-2 flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-2" />
                      Benefits:
                    </h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.benefits.map((benefit, idx) => (
                        <span key={idx} className="bg-white/80 text-gray-700 px-3 py-1 rounded-full text-xs font-open-sans border border-orange-200">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-orange-200">
                    <p className="font-open-sans text-sm text-gray-600">
                      <span className="font-semibold flex items-center">
                        <Leaf className="h-4 w-4 text-green-500 mr-1" />
                        Spa Ritual:
                      </span>
                      {product.spaRitual}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spa Routines */}
      <section className="py-20 bg-gradient-to-r from-pink-100 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Create Your Spa Ritual
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Follow these curated routines for the ultimate wellness experience
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {spaRoutines.map((routine, index) => (
              <div key={index} className="bg-white rounded-3xl p-8 shadow-xl">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-pink-500 to-orange-500 p-4 rounded-2xl mr-4">
                    <Sparkles className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-playfair font-bold text-gray-800">
                      {routine.title}
                    </h3>
                    <p className="font-open-sans text-sm text-gray-600">
                      Duration: {routine.duration}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  {routine.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start">
                      <span className="bg-gradient-to-r from-pink-400 to-orange-400 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-1 flex-shrink-0">
                        {stepIndex + 1}
                      </span>
                      <p className="font-open-sans text-gray-700">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-pink-50 to-orange-50 p-4 rounded-2xl border border-pink-200">
                  <p className="font-playfair italic text-gray-700">
                    <strong>Result:</strong> {routine.mood}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thai Wellness Heritage */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-playfair font-bold text-gray-800">
                Thai Wellness Traditions
              </h2>
              <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                Our spa collection honors Thailand's rich tradition of wellness and healing. 
                For centuries, Thai culture has embraced the therapeutic power of natural ingredients, 
                aromatherapy, and ritual self-care practices.
              </p>
              <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                We've carefully selected ingredients and formulations that reflect this heritage, 
                bringing you authentic wellness experiences that have been trusted for generations.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center bg-green-50 px-4 py-2 rounded-full">
                  <Leaf className="h-5 w-5 text-green-600 mr-2" />
                  <span className="font-open-sans text-sm text-green-800">Natural Botanicals</span>
                </div>
                <div className="flex items-center bg-purple-50 px-4 py-2 rounded-full">
                  <Flower className="h-5 w-5 text-purple-600 mr-2" />
                  <span className="font-open-sans text-sm text-purple-800">Aromatherapy</span>
                </div>
                <div className="flex items-center bg-pink-50 px-4 py-2 rounded-full">
                  <Heart className="h-5 w-5 text-pink-600 mr-2" />
                  <span className="font-open-sans text-sm text-pink-800">Mindful Rituals</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800&h=600"
                alt="Thai wellness tradition"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-6 rounded-2xl shadow-lg">
                <p className="font-montserrat font-bold text-xl">1000+</p>
                <p className="font-open-sans text-sm">Years of Tradition</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-pink-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold mb-6">
            Begin Your Spa Journey Today
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Transform your daily routine into a luxurious spa ritual with our premium body care collection
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/general-inquiry"
              className="bg-white text-pink-600 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Get Spa Consultation
            </Link>
            <Link
              to="/products"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-white hover:text-pink-600 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SpaBodyCare;