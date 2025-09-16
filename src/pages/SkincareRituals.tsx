import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, Star, ArrowRight, Sparkles } from 'lucide-react';

const SkincareRituals = () => {
  const morningRoutine = [
    {
      step: 1,
      title: "Cleanse",
      product: "Herbalife SKIN Polishing Citrus Cleanser",
      description: "Gently removes impurities while energizing your skin with vitamin C",
      time: "1 minute",
      benefits: ["Deep cleansing", "Vitamin C boost", "Prepares skin"]
    },
    {
      step: 2,
      title: "Tone",
      product: "Herbalife SKIN Soothing Aloe Toner",
      description: "Balances and prepares your skin for optimal product absorption",
      time: "30 seconds",
      benefits: ["pH balance", "Hydration prep", "Calming effect"]
    },
    {
      step: 3,
      title: "Treat",
      product: "Herbalife SKIN Firming Eye Gel",
      description: "Targets fine lines, puffiness, and dark circles around delicate eye area",
      time: "1 minute",
      benefits: ["Reduces puffiness", "Firms skin", "Brightens eyes"]
    },
    {
      step: 4,
      title: "Protect",
      product: "Protective Day Moisturizer SPF 30",
      description: "Daily protection with broad-spectrum SPF and hydration",
      time: "1 minute",
      benefits: ["UV protection", "All-day moisture", "Anti-aging defense"]
    }
  ];

  const eveningRoutine = [
    {
      step: 1,
      title: "Cleanse",
      product: "Herbalife SKIN Polishing Citrus Cleanser",
      description: "Remove makeup, sunscreen, and daily impurities",
      time: "1 minute",
      benefits: ["Thorough cleansing", "Removes impurities", "Refreshes skin"]
    },
    {
      step: 2,
      title: "Tone",
      product: "Herbalife SKIN Soothing Aloe Toner",
      description: "Restore skin's natural pH and prepare for treatment",
      time: "30 seconds",
      benefits: ["Balances pH", "Prepares skin", "Soothes irritation"]
    },
    {
      step: 3,
      title: "Treat",
      product: "Targeted Treatment Serum",
      description: "Concentrated formula with peptides and antioxidants",
      time: "2 minutes",
      benefits: ["Anti-aging peptides", "Antioxidant protection", "Deep nourishment"]
    },
    {
      step: 4,
      title: "Moisturize",
      product: "Replenishing Night Cream",
      description: "Overnight renewal with advanced hydration complex",
      time: "1 minute",
      benefits: ["Overnight repair", "Deep hydration", "Youthful appearance"]
    }
  ];

  const weeklyTreatments = [
    {
      treatment: "Exfoliating Renewal Mask",
      frequency: "2-3 times per week",
      duration: "10-15 minutes",
      benefits: ["Removes dead skin", "Smooths texture", "Brightens complexion"],
      instructions: "Apply to clean, dry skin. Leave on for 10 minutes, then rinse with warm water."
    },
    {
      treatment: "Hydrating Sheet Mask",
      frequency: "1-2 times per week",
      duration: "15-20 minutes",
      benefits: ["Intense hydration", "Calms skin", "Reduces inflammation"],
      instructions: "Apply to clean skin. Leave on for 15 minutes, then remove and gently pat remaining serum into skin."
    }
  ];

  const tips = [
    {
      title: "Consistency is Key",
      description: "Use your skincare products daily for best results. It takes 4-6 weeks for your skin to adjust and show improvements.",
      icon: <CheckCircle className="h-5 w-5 text-green-600" />
    },
    {
      title: "Patch Test First",
      description: "Before using any new product, do a patch test on a small area of skin to check for allergic reactions.",
      icon: <Star className="h-5 w-5 text-yellow-600" />
    },
    {
      title: "Clean Tools Matter",
      description: "Wash your hands before applying products and ensure your applicators are clean to prevent bacterial contamination.",
      icon: <Sparkles className="h-5 w-5 text-blue-600" />
    },
    {
      title: "Layer Products Correctly",
      description: "Apply products from thinnest to thickest consistency. Wait 1-2 minutes between layers for better absorption.",
      icon: <Clock className="h-5 w-5 text-purple-600" />
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/80 to-green-600/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Skincare Rituals
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Transform your skin with daily rituals that nourish, protect, and rejuvenate
          </p>
        </div>
      </section>

      {/* Morning Routine */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Morning Ritual (5 minutes)
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Start your day with fresh, protected skin that glows with natural radiance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {morningRoutine.map((step, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-montserrat font-bold">
                    {step.step}
                  </div>
                  <div className="text-sm font-open-sans text-green-600 font-semibold">
                    {step.time}
                  </div>
                </div>

                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>

                <h4 className="text-sm font-montserrat font-semibold text-green-600 mb-3">
                  {step.product}
                </h4>

                <p className="font-open-sans text-gray-600 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="space-y-1">
                  {step.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-xs font-open-sans text-gray-600">
                      <CheckCircle className="h-3 w-3 text-green-600 mr-2 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evening Routine */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Evening Ritual (7 minutes)
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Repair and renew your skin while you sleep for maximum rejuvenation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {eveningRoutine.map((step, index) => (
              <div key={index} className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-purple-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-montserrat font-bold">
                    {step.step}
                  </div>
                  <div className="text-sm font-open-sans text-purple-600 font-semibold">
                    {step.time}
                  </div>
                </div>

                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                  {step.title}
                </h3>

                <h4 className="text-sm font-montserrat font-semibold text-purple-600 mb-3">
                  {step.product}
                </h4>

                <p className="font-open-sans text-gray-600 text-sm leading-relaxed mb-4">
                  {step.description}
                </p>

                <div className="space-y-1">
                  {step.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center text-xs font-open-sans text-gray-600">
                      <CheckCircle className="h-3 w-3 text-purple-600 mr-2 flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Treatments */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Weekly Enhancement Treatments
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Deep treatments that take your skincare to the next level
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {weeklyTreatments.map((treatment, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                  {treatment.treatment}
                </h3>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="text-sm font-open-sans text-gray-600">Frequency</div>
                    <div className="font-montserrat font-semibold text-blue-600">{treatment.frequency}</div>
                  </div>
                  <div>
                    <div className="text-sm font-open-sans text-gray-600">Duration</div>
                    <div className="font-montserrat font-semibold text-blue-600">{treatment.duration}</div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Benefits:</h4>
                  <ul className="space-y-2">
                    {treatment.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                        <Star className="h-4 w-4 text-blue-600 mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/50 rounded-lg p-4">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-2">How to Use:</h4>
                  <p className="text-sm font-open-sans text-gray-600 leading-relaxed">
                    {treatment.instructions}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Tips */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Expert Tips for Success
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Professional advice to maximize your skincare results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tips.map((tip, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center">
                <div className="flex justify-center mb-4">
                  {tip.icon}
                </div>
                <h3 className="text-lg font-montserrat font-bold mb-3">
                  {tip.title}
                </h3>
                <p className="font-open-sans text-green-100 text-sm leading-relaxed">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results & Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              What to Expect
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Realistic timeline for visible skincare improvements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-montserrat font-bold text-green-600">1-2</span>
              </div>
              <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-2">Weeks 1-2</h3>
              <p className="font-open-sans text-gray-600 text-sm">
                Skin feels softer and more hydrated. Initial brightness appears.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-montserrat font-bold text-blue-600">4-6</span>
              </div>
              <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-2">Weeks 4-6</h3>
              <p className="font-open-sans text-gray-600 text-sm">
                Fine lines soften, pores appear smaller, skin tone becomes more even.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-montserrat font-bold text-purple-600">8-12</span>
              </div>
              <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-2">Weeks 8-12</h3>
              <p className="font-open-sans text-gray-600 text-sm">
                Significant improvement in firmness, reduced dark spots, enhanced glow.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-montserrat font-bold text-orange-600">6+</span>
              </div>
              <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-2">Months 6+</h3>
              <p className="font-open-sans text-gray-600 text-sm">
                Maximum anti-aging benefits achieved. Continued use maintains youthful appearance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Transform Your Skin?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Start your personalized skincare journey with our premium Herbalife products
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/skincare"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg flex items-center"
            >
              Shop Skincare Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/starter-kits-travel"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Get Starter Kit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkincareRituals;