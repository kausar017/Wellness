import React from 'react';
import { Shield, Heart, Users, Award, Target } from 'lucide-react';

const MissionValues = () => {
  const values = [
    {
      icon: <Shield className="h-12 w-12 text-white" />,
      title: "INTEGRITY",
      description: "We believe in honest, transparent relationships",
      gradient: "from-blue-500 to-blue-600",
      details: "Every interaction we have is built on trust, honesty, and ethical business practices. We believe that integrity is the foundation of lasting relationships and sustainable success."
    },
    {
      icon: <Heart className="h-12 w-12 text-white" />,
      title: "WELLNESS",
      description: "Health is wealth, and we're committed to both",
      gradient: "from-green-500 to-green-600",
      details: "We understand that true wealth encompasses both physical health and financial prosperity. Our mission is to help others achieve both through premium nutrition and business opportunities."
    },
    {
      icon: <Users className="h-12 w-12 text-white" />,
      title: "COMMUNITY",
      description: "Success is better when shared",
      gradient: "from-purple-500 to-purple-600",
      details: "We believe in the power of community support. By lifting each other up, celebrating victories together, and providing mutual support, we all achieve greater success."
    },
    {
      icon: <Award className="h-12 w-12 text-white" />,
      title: "EXCELLENCE",
      description: "Premium products deserve premium service",
      gradient: "from-yellow-500 to-yellow-600",
      details: "We are committed to delivering excellence in everything we do - from the products we offer to the support we provide. Excellence is not just a goal, it's our standard."
    },
    {
      icon: <Target className="h-12 w-12 text-white" />,
      title: "EMPOWERMENT",
      description: "We help others achieve their dreams",
      gradient: "from-red-500 to-red-600",
      details: "Our greatest satisfaction comes from empowering others to reach their full potential. We provide the tools, knowledge, and support needed to turn dreams into reality."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="py-32 bg-cover bg-center bg-no-repeat relative"
        style={{
          backgroundImage: 'url("https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=1920&h=800")'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-700/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Mission & Values
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Our values drive everything we do
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-8">
            Our Mission
          </h2>
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-3xl p-8 md:p-12">
            <p className="text-2xl font-playfair italic text-gray-800 leading-relaxed">
              "To empower individuals and families to achieve optimal wellness through premium nutrition, 
              personalized support, and a thriving community network."
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl font-open-sans text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide our decisions, shape our culture, and define who we are as a company
            </p>
          </div>

          <div className="space-y-12">
            {values.map((value, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}>
                <div className="w-full lg:w-1/2">
                  <div className={`bg-gradient-to-br ${value.gradient} rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300`}>
                    <div className="flex items-center mb-6">
                      <div className="bg-white/20 p-4 rounded-2xl mr-6">
                        {value.icon}
                      </div>
                      <h3 className="text-3xl font-montserrat font-bold">
                        {value.title}
                      </h3>
                    </div>
                    <p className="text-xl font-open-sans mb-4 opacity-90">
                      {value.description}
                    </p>
                  </div>
                </div>
                <div className="w-full lg:w-1/2">
                  <div className="bg-white rounded-2xl p-8 shadow-lg">
                    <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                      {value.details}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Live Our Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              How We Live Our Values
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Our values aren't just words on a wall - they're actions we take every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Community First
              </h3>
              <p className="font-open-sans text-gray-600">
                We put our community's needs first, celebrating successes and providing support during challenges.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Wellness Focus
              </h3>
              <p className="font-open-sans text-gray-600">
                Every decision we make considers the health and wellness impact on our community members.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                Excellence Standard
              </h3>
              <p className="font-open-sans text-gray-600">
                We continuously improve our services and support to exceed expectations at every touchpoint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Share Our Values?
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto leading-relaxed">
            If these values resonate with you, we'd love to have you join our wellness community
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/join-community"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Join Our Community
            </a>
            <a
              href="/business-inquiry"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-white hover:text-green-800 transition-colors"
            >
              Start Your Business
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MissionValues;