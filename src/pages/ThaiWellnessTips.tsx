import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Heart, Sun, ArrowRight, CheckCircle } from 'lucide-react';

const ThaiWellnessTips = () => {
  const traditionalPractices = [
    {
      title: "Traditional Thai Massage",
      description: "Ancient healing art that combines acupressure, stretching, and energy work",
      benefits: [
        "Improves circulation and lymphatic flow",
        "Reduces muscle tension and pain",
        "Balances body's energy (sen lines)",
        "Enhances flexibility and mobility"
      ],
      modernApplication: "Combine with Herbalife's targeted nutrition for enhanced recovery",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      icon: <Heart className="h-8 w-8 text-red-600" />
    },
    {
      title: "Herbal Compress Therapy",
      description: "Warm herbal poultices applied to the body for therapeutic benefits",
      benefits: [
        "Reduces inflammation and swelling",
        "Relieves joint and muscle pain",
        "Improves skin health and circulation",
        "Promotes relaxation and stress relief"
      ],
      modernApplication: "Use alongside Herbalife's herbal tea concentrates for internal wellness",
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      icon: <Leaf className="h-8 w-8 text-green-600" />
    },
    {
      title: "Mindful Breathing (Pranayama)",
      description: "Conscious breathing techniques that calm the mind and balance emotions",
      benefits: [
        "Reduces stress and anxiety",
        "Improves focus and mental clarity",
        "Enhances oxygen utilization",
        "Promotes emotional balance"
      ],
      modernApplication: "Practice before Herbalife Formula 1 intake for better nutrient absorption",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      icon: <Sun className="h-8 w-8 text-yellow-600" />
    }
  ];

  const dailyHabits = [
    {
      time: "Morning",
      title: "Sunrise Meditation",
      description: "Start your day with 10 minutes of mindful breathing in natural light",
      thaiWisdom: "Connect with the rising sun's energy for vitality",
      herbalifeTip: "Follow with Herbalife tea for sustained energy"
    },
    {
      time: "Midday",
      title: "Herbal Tea Ritual",
      description: "Take a mindful break with warm herbal tea and deep breathing",
      thaiWisdom: "Honor the body's natural rhythms with nourishing pauses",
      herbalifeTip: "Use Herbalife Herbal Tea Concentrate for authentic herbal benefits"
    },
    {
      time: "Evening",
      title: "Gratitude Reflection",
      description: "End your day by acknowledging three things you're grateful for",
      thaiWisdom: "Cultivate contentment and positive energy flow",
      herbalifeTip: "Pair with evening Formula 1 for restorative nutrition"
    }
  ];

  const seasonalWisdom = [
    {
      season: "Hot Season (March-May)",
      thaiWisdom: "Cooling practices to balance internal heat",
      practices: [
        "Drink coconut water and herbal teas",
        "Eat cooling foods (cucumber, watermelon)",
        "Practice gentle morning yoga",
        "Use light, breathable fabrics"
      ],
      herbalifeSupport: "Herbalife Herbal Tea Concentrate for natural cooling"
    },
    {
      season: "Rainy Season (June-October)",
      thaiWisdom: "Grounding practices for stability and immunity",
      practices: [
        "Stay warm and dry",
        "Eat warming ginger and turmeric",
        "Practice grounding meditation",
        "Maintain consistent sleep schedule"
      ],
      herbalifeSupport: "Total Control for metabolism and energy balance"
    },
    {
      season: "Cool Season (November-February)",
      thaiWisdom: "Nourishing practices for warmth and vitality",
      practices: [
        "Eat warming, nourishing foods",
        "Practice gentle internal exercises",
        "Maintain body heat with warm clothing",
        "Focus on deep, restorative rest"
      ],
      herbalifeSupport: "Formula 1 shakes for complete daily nutrition"
    }
  ];

  const modernIntegrations = [
    {
      traditional: "Thai Herbal Wisdom",
      modern: "Herbalife Science",
      integration: "Ancient herbs meet modern nutritional science for enhanced benefits",
      example: "Turmeric + Curcumin extracts for superior anti-inflammatory effects"
    },
    {
      traditional: "Energy Line Massage",
      modern: "Targeted Nutrition",
      integration: "Acupressure points enhanced with specific nutrient delivery",
      example: "Massage + Herbalife supplements for improved circulation"
    },
    {
      traditional: "Seasonal Eating",
      modern: "Personalized Nutrition",
      integration: "Traditional seasonal wisdom guides modern nutritional choices",
      example: "Cool season warming foods + appropriate Herbalife products"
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
            Thai Wellness Tips
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Ancient Thai wisdom meets modern nutrition for holistic health and vitality
          </p>
        </div>
      </section>

      {/* Traditional Practices */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Traditional Thai Healing Arts
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Time-honored practices that promote balance, healing, and vitality
            </p>
          </div>

          <div className="space-y-16">
            {traditionalPractices.map((practice, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-2xl">
                      {practice.icon}
                    </div>
                    <h3 className="text-3xl font-montserrat font-bold text-gray-800">
                      {practice.title}
                    </h3>
                  </div>

                  <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                    {practice.description}
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-montserrat font-semibold text-gray-800">Key Benefits:</h4>
                    {practice.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                        <span className="font-open-sans text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-montserrat font-semibold text-blue-800 mb-2">Modern Integration:</h4>
                    <p className="font-open-sans text-blue-700 text-sm">
                      {practice.modernApplication}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <img
                    src={practice.image}
                    alt={practice.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Rituals */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Daily Thai Wellness Rituals
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Simple practices to integrate ancient wisdom into your modern lifestyle
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dailyHabits.map((habit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="font-montserrat font-bold text-lg">
                      {habit.time === "Morning" ? "🌅" : habit.time === "Midday" ? "☀️" : "🌙"}
                    </span>
                  </div>
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                    {habit.title}
                  </h3>
                  <div className="text-sm font-open-sans text-green-600 font-semibold uppercase tracking-wide">
                    {habit.time}
                  </div>
                </div>

                <p className="font-open-sans text-gray-600 leading-relaxed mb-6">
                  {habit.description}
                </p>

                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-montserrat font-semibold text-green-800 mb-2">Thai Wisdom:</h4>
                    <p className="font-open-sans text-green-700 text-sm">
                      {habit.thaiWisdom}
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-montserrat font-semibold text-blue-800 mb-2">Herbalife Integration:</h4>
                    <p className="font-open-sans text-blue-700 text-sm">
                      {habit.herbalifeTip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Wisdom */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Seasonal Thai Wisdom
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Living in harmony with Thailand's three seasons for optimal health
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {seasonalWisdom.map((season, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                  {season.season}
                </h3>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-green-800 mb-3">Thai Seasonal Wisdom:</h4>
                  <p className="font-open-sans text-gray-700 leading-relaxed">
                    {season.thaiWisdom}
                  </p>
                </div>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Recommended Practices:</h4>
                  <ul className="space-y-2">
                    {season.practices.map((practice, idx) => (
                      <li key={idx} className="flex items-start text-sm font-open-sans text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                        {practice}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-montserrat font-semibold text-blue-800 mb-2">Herbalife Support:</h4>
                  <p className="font-open-sans text-blue-700 text-sm">
                    {season.herbalifeSupport}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Integration */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Ancient Wisdom + Modern Science
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              How traditional Thai practices enhance modern Herbalife nutrition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {modernIntegrations.map((integration, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="text-center mb-6">
                  <div className="bg-yellow-400 text-gray-800 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 font-montserrat font-bold">
                    +
                  </div>
                  <h3 className="text-xl font-montserrat font-bold mb-2">
                    {integration.traditional}
                  </h3>
                  <div className="text-yellow-400 mb-4">+</div>
                  <h3 className="text-xl font-montserrat font-bold mb-4">
                    {integration.modern}
                  </h3>
                </div>

                <p className="font-open-sans text-green-100 text-center mb-6 leading-relaxed">
                  {integration.integration}
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <h4 className="font-montserrat font-semibold text-yellow-400 mb-2">Example:</h4>
                  <p className="font-open-sans text-white/90 text-sm">
                    {integration.example}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            The Thai Wellness Philosophy
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-xl font-open-sans text-gray-600 leading-relaxed mb-8">
              Thai wellness is about living in harmony with nature's rhythms, understanding the body's energy flow,
              and maintaining balance between mind, body, and spirit. It's not just about treating symptoms—it's about
              creating sustainable health through mindful living and natural balance.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">🌱</div>
                <h3 className="font-montserrat font-bold text-gray-800 mb-2">Natural Balance</h3>
                <p className="font-open-sans text-gray-600 text-sm">
                  Working with nature's cycles rather than against them
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-montserrat font-bold text-gray-800 mb-2">Energy Flow</h3>
                <p className="font-open-sans text-gray-600 text-sm">
                  Maintaining clear and balanced energy pathways
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">🧘</div>
                <h3 className="font-montserrat font-bold text-gray-800 mb-2">Mindful Living</h3>
                <p className="font-open-sans text-gray-600 text-sm">
                  Conscious choices that support holistic well-being
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Experience Thai Wellness Today
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Combine ancient Thai wisdom with modern Herbalife nutrition for complete wellness transformation
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/hero-collection"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg flex items-center"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/spa-body-care"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Explore Spa Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ThaiWellnessTips;