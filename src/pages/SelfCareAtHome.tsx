import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Bath, Heart, Sparkles, Clock, ArrowRight, CheckCircle } from 'lucide-react';

const SelfCareAtHome = () => {
  const homeSpaIdeas = [
    {
      title: "Ultimate Relaxation Bath",
      duration: "45 minutes",
      difficulty: "Easy",
      description: "Transform your bathroom into a luxurious spa experience",
      ingredients: [
        "2 cups Epsom salts",
        "10 drops lavender essential oil",
        "1 cup baking soda",
        "Handful of fresh rose petals"
      ],
      instructions: [
        "Fill tub with warm water",
        "Add Epsom salts and baking soda",
        "Add essential oils and rose petals",
        "Soak for 20-30 minutes",
        "Rinse with cool water"
      ],
      benefits: ["Muscle relaxation", "Stress reduction", "Improved sleep", "Skin detoxification"],
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      herbalifePairing: "Follow with Herbalife Herbal Tea Concentrate for enhanced relaxation"
    },
    {
      title: "DIY Facial Treatment",
      duration: "30 minutes",
      difficulty: "Medium",
      description: "Professional-grade facial using natural ingredients",
      ingredients: [
        "1 tbsp honey",
        "1 tbsp yogurt",
        "1 tsp lemon juice",
        "1/2 tsp turmeric powder"
      ],
      instructions: [
        "Cleanse face thoroughly",
        "Mix ingredients into paste",
        "Apply to face (avoid eye area)",
        "Leave on for 15 minutes",
        "Rinse with warm water"
      ],
      benefits: ["Brightens skin", "Reduces inflammation", "Gentle exfoliation", "Natural glow"],
      image: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      herbalifePairing: "Use alongside Herbalife SKIN products for enhanced results"
    },
    {
      title: "Aromatherapy Massage",
      duration: "60 minutes",
      difficulty: "Easy",
      description: "Full-body massage using essential oils and self-massage techniques",
      ingredients: [
        "2 tbsp carrier oil (coconut or jojoba)",
        "8 drops eucalyptus oil",
        "6 drops peppermint oil",
        "4 drops lavender oil"
      ],
      instructions: [
        "Mix oils in a small bottle",
        "Warm oil between hands",
        "Start with feet, work upwards",
        "Use long, firm strokes",
        "Focus on areas of tension"
      ],
      benefits: ["Pain relief", "Improved circulation", "Stress reduction", "Better sleep"],
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      herbalifePairing: "Combine with Total Control for enhanced energy and recovery"
    }
  ];

  const relaxationTechniques = [
    {
      title: "Progressive Muscle Relaxation",
      duration: "15 minutes",
      description: "Systematically tense and release muscle groups for deep relaxation",
      steps: [
        "Lie down in a quiet space",
        "Start with your toes - tense for 5 seconds, release",
        "Work up through feet, legs, abdomen, chest, arms, neck, face",
        "Notice the contrast between tension and relaxation",
        "End with deep breathing"
      ],
      benefits: ["Reduces physical tension", "Lowers stress hormones", "Improves sleep quality", "Enhances body awareness"],
      icon: <Home className="h-8 w-8 text-blue-600" />
    },
    {
      title: "Guided Visualization",
      duration: "20 minutes",
      description: "Mental imagery for stress relief and positive mindset",
      steps: [
        "Find a comfortable seated position",
        "Close your eyes and take deep breaths",
        "Imagine a peaceful place (beach, forest, mountain)",
        "Engage all senses in the visualization",
        "Slowly return to present moment"
      ],
      benefits: ["Reduces anxiety", "Improves mood", "Enhances creativity", "Builds mental resilience"],
      icon: <Heart className="h-8 w-8 text-pink-600" />
    },
    {
      title: "Breathing Exercises",
      duration: "10 minutes",
      description: "Simple breathing techniques for instant calm",
      steps: [
        "Sit comfortably with spine straight",
        "Place one hand on belly, one on chest",
        "Inhale slowly through nose for 4 counts",
        "Hold breath for 4 counts",
        "Exhale through mouth for 6 counts",
        "Repeat for 5-10 minutes"
      ],
      benefits: ["Immediate stress relief", "Better oxygen utilization", "Improved focus", "Lowers blood pressure"],
      icon: <Sparkles className="h-8 w-8 text-green-600" />
    }
  ];

  const weeklyRoutines = [
    {
      day: "Monday",
      focus: "Reset & Renew",
      activities: [
        "Morning meditation (10 min)",
        "Green smoothie breakfast",
        "Evening bath ritual",
        "Gratitude journaling"
      ],
      herbalifeTip: "Start week with Formula 1 shake for sustained energy"
    },
    {
      day: "Tuesday",
      focus: "Movement & Flow",
      activities: [
        "Gentle yoga or stretching",
        "Walk in nature",
        "Healthy meal prep",
        "Reading before bed"
      ],
      herbalifeTip: "Use Herbal Tea Concentrate for post-activity recovery"
    },
    {
      day: "Wednesday",
      focus: "Mindful Awareness",
      activities: [
        "Breathing exercises",
        "Digital detox hour",
        "Nutritious lunch",
        "Creative hobby time"
      ],
      herbalifeTip: "Mid-week boost with Total Control"
    },
    {
      day: "Thursday",
      focus: "Self-Expression",
      activities: [
        "Journaling or creative writing",
        "Healthy cooking experiment",
        "Phone call to loved one",
        "Light exercise"
      ],
      herbalifeTip: "Sustain energy with balanced nutrition"
    },
    {
      day: "Friday",
      focus: "Celebration",
      activities: [
        "Favorite relaxation activity",
        "Treat yourself mindfully",
        "Reflect on week's achievements",
        "Prepare for weekend rest"
      ],
      herbalifeTip: "Weekend preparation with complete nutrition"
    },
    {
      day: "Saturday",
      focus: "Recharge",
      activities: [
        "Extended relaxation time",
        "Nature connection",
        "Healthy social activity",
        "Early bedtime"
      ],
      herbalifeTip: "Recovery nutrition for active weekend"
    },
    {
      day: "Sunday",
      focus: "Preparation",
      activities: [
        "Meal planning for week",
        "Home organization",
        "Family time",
        "Set intentions for new week"
      ],
      herbalifeTip: "Foundation for successful week ahead"
    }
  ];

  const spaceTransformation = [
    {
      area: "Bathroom Spa",
      tips: [
        "Add soft lighting with candles or dimmable lights",
        "Play calming music or nature sounds",
        "Keep plush towels and robes nearby",
        "Stock natural bath products",
        "Add plants for fresh oxygen"
      ],
      budget: "Low",
      time: "30 minutes setup"
    },
    {
      area: "Bedroom Sanctuary",
      tips: [
        "Use high-quality, comfortable bedding",
        "Create a technology-free zone",
        "Add aromatherapy diffuser",
        "Include comfortable seating for reading",
        "Use calming colors and soft textures"
      ],
      budget: "Medium",
      time: "1-2 hours setup"
    },
    {
      area: "Living Room Retreat",
      tips: [
        "Create a dedicated relaxation corner",
        "Add comfortable cushions and blankets",
        "Include books and journals",
        "Play soft background music",
        "Keep herbal teas and healthy snacks"
      ],
      budget: "Low to Medium",
      time: "45 minutes setup"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/80 to-green-600/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Self-Care at Home
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Create your personal wellness sanctuary with simple, effective self-care rituals
          </p>
        </div>
      </section>

      {/* Home Spa Ideas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              DIY Home Spa Treatments
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Professional spa results in the comfort of your own home
            </p>
          </div>

          <div className="space-y-16">
            {homeSpaIdeas.map((spa, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-montserrat font-bold text-gray-800">
                      {spa.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 text-gray-600 mr-1" />
                        {spa.duration}
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        spa.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                        spa.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {spa.difficulty}
                      </span>
                    </div>
                  </div>

                  <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                    {spa.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Ingredients:</h4>
                      <ul className="space-y-2">
                        {spa.ingredients.map((ingredient, idx) => (
                          <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Instructions:</h4>
                      <ol className="space-y-2">
                        {spa.instructions.map((instruction, idx) => (
                          <li key={idx} className="flex items-start text-sm font-open-sans text-gray-600">
                            <span className="bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-2 mt-0.5 flex-shrink-0">
                              {idx + 1}
                            </span>
                            {instruction}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-montserrat font-semibold text-blue-800 mb-2">Benefits:</h4>
                    <div className="flex flex-wrap gap-2">
                      {spa.benefits.map((benefit, idx) => (
                        <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-open-sans">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-montserrat font-semibold text-green-800 mb-2">Herbalife Enhancement:</h4>
                    <p className="font-open-sans text-green-700 text-sm">
                      {spa.herbalifePairing}
                    </p>
                  </div>
                </div>

                <div className="relative">
                  <img
                    src={spa.image}
                    alt={spa.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relaxation Techniques */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Mindful Relaxation Techniques
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Simple practices for instant calm and stress relief
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relaxationTechniques.map((technique, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    {technique.icon}
                  </div>
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-2">
                    {technique.title}
                  </h3>
                  <div className="flex items-center justify-center text-sm text-gray-600 mb-4">
                    <Clock className="h-4 w-4 mr-1" />
                    {technique.duration}
                  </div>
                </div>

                <p className="font-open-sans text-gray-600 leading-relaxed mb-6">
                  {technique.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-3">How to Practice:</h4>
                  <ol className="space-y-2">
                    {technique.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start text-sm font-open-sans text-gray-600">
                        <span className="bg-green-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-2 mt-0.5 flex-shrink-0">
                          {idx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-montserrat font-semibold text-green-800 mb-2">Benefits:</h4>
                  <div className="flex flex-wrap gap-2">
                    {technique.benefits.map((benefit, idx) => (
                      <span key={idx} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-open-sans">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Self-Care Routine */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Weekly Self-Care Routine
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Build sustainable wellness habits with this 7-day plan
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weeklyRoutines.map((day, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-1">
                    {day.day}
                  </h3>
                  <p className="text-sm font-open-sans text-green-600 font-semibold">
                    {day.focus}
                  </p>
                </div>

                <div className="mb-4">
                  <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Activities:</h4>
                  <ul className="space-y-2">
                    {day.activities.map((activity, idx) => (
                      <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-blue-50 p-3 rounded-lg">
                  <h4 className="font-montserrat font-semibold text-blue-800 mb-1 text-sm">Herbalife Tip:</h4>
                  <p className="font-open-sans text-blue-700 text-xs">
                    {day.herbalifeTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Space Transformation */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Transform Your Space
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Create dedicated wellness zones in your home for maximum self-care benefits
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {spaceTransformation.map((space, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-montserrat font-bold mb-6 text-center">
                  {space.area}
                </h3>

                <div className="mb-6">
                  <h4 className="font-montserrat font-semibold text-yellow-400 mb-3">Quick Setup Tips:</h4>
                  <ul className="space-y-2">
                    {space.tips.map((tip, idx) => (
                      <li key={idx} className="flex items-start text-sm font-open-sans text-green-100">
                        <CheckCircle className="h-4 w-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center text-sm">
                  <div>
                    <span className="font-open-sans text-green-100">Budget: </span>
                    <span className="font-montserrat font-semibold text-yellow-400">{space.budget}</span>
                  </div>
                  <div>
                    <span className="font-open-sans text-green-100">Time: </span>
                    <span className="font-montserrat font-semibold text-yellow-400">{space.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Start Your Home Wellness Journey
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Transform your home into a sanctuary of wellness with our premium products and expert guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/starter-kits-travel"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg flex items-center"
            >
              <Bath className="mr-2 h-5 w-5" />
              Get Starter Kit
            </Link>
            <Link
              to="/spa-body-care"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Explore Spa Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SelfCareAtHome;