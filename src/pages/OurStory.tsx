import React from 'react';
import { Calendar, TrendingUp, Users, Award, Target } from 'lucide-react';

const OurStory = () => {
  const timeline = [
    {
      year: "2010",
      title: "Personal Health Transformation",
      description: "Our founder's journey began with a personal health challenge that led to discovering the power of proper nutrition and wellness.",
      icon: <Target className="h-6 w-6 text-green-600" />
    },
    {
      year: "2015",
      title: "Became Herbalife Distributor",
      description: "After experiencing life-changing results, we officially joined the Herbalife family to help others achieve similar transformations.",
      icon: <Award className="h-6 w-6 text-green-600" />
    },
    {
      year: "2018",
      title: "Built Wellness Community",
      description: "Expanded our reach across Thailand, building a network of wellness enthusiasts and successful entrepreneurs.",
      icon: <Users className="h-6 w-6 text-green-600" />
    },
    {
      year: "2020",
      title: "Launched Sense of Siam Brand",
      description: "Created our unique brand identity combining Herbalife excellence with Thai wellness traditions and hospitality.",
      icon: <TrendingUp className="h-6 w-6 text-green-600" />
    },
    {
      year: "2024",
      title: "Expanding Digital Presence",
      description: "Embracing digital transformation to reach and support more people on their wellness journeys across Southeast Asia.",
      icon: <Calendar className="h-6 w-6 text-green-600" />
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/90 to-green-600/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Our Journey to Wellness Excellence
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            What started as a personal transformation journey has grown into a community of wellness enthusiasts across Thailand and beyond
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl font-open-sans text-gray-600 leading-relaxed mb-8">
            From struggling with health challenges to building a thriving wellness business, our story is proof 
            that with the right products and support, anyone can transform their life.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Our Timeline
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Milestones in our wellness journey
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-300 hidden lg:block"></div>

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center mb-4">
                        <div className="bg-green-100 p-3 rounded-full mr-4">
                          {item.icon}
                        </div>
                        <span className="text-3xl font-playfair font-bold text-green-600">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
                        {item.title}
                      </h3>
                      <p className="font-open-sans text-gray-600 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="hidden lg:flex w-2/12 justify-center">
                    <div className="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-lg relative z-10"></div>
                  </div>
                  
                  <div className="w-full lg:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Preview */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Our Core Values
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto leading-relaxed">
            These principles have guided us throughout our journey and continue to shape how we serve our community
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Integrity</h3>
              <p className="font-open-sans text-green-100">Honest, transparent relationships</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Wellness</h3>
              <p className="font-open-sans text-green-100">Health is wealth, we're committed to both</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Community</h3>
              <p className="font-open-sans text-green-100">Success is better when shared</p>
            </div>
          </div>

          <a
            href="/mission-values"
            className="inline-block bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
          >
            Explore All Our Values
          </a>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Celebrating Our Journey
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Moments that define our story
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <img
              src="https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=500&h=400"
              alt="Team celebration"
              className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full h-64 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=500&h=400"
              alt="Training session"
              className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full h-64 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=500&h=400"
              alt="Success stories"
              className="rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurStory;