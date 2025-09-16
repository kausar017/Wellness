import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Award, Heart, TrendingUp, Globe, Shield } from 'lucide-react';

const About = () => {
  const whyChooseUs = [
    {
      icon: <Award className="h-8 w-8 text-green-600" />,
      title: "30+ Years Herbalife Experience",
      description: "Decades of proven success in nutrition and wellness industry"
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Personalized Wellness Plans",
      description: "Customized approaches tailored to your unique health goals"
    },
    {
      icon: <Heart className="h-8 w-8 text-green-600" />,
      title: "Community Support Network",
      description: "Join a thriving community of wellness enthusiasts and entrepreneurs"
    },
    {
      icon: <Globe className="h-8 w-8 text-green-600" />,
      title: "Thai Wellness Integration",
      description: "Combining modern nutrition with traditional Thai wellness wisdom"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-green-600" />,
      title: "Proven Results",
      description: "Thousands of successful transformations and business success stories"
    },
    {
      icon: <Shield className="h-8 w-8 text-green-600" />,
      title: "Quality Guarantee",
      description: "Premium products backed by science and quality assurance"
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
            About Sense of Siam
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in wellness transformation and business success
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800">
                Our Wellness Mission
              </h2>
              <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                Sense of Siam was founded with a simple belief: everyone deserves to live their healthiest, 
                most vibrant life. We combine the proven science of Herbalife nutrition with the ancient 
                wellness wisdom of Thai culture to create transformative health solutions.
              </p>
              
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-8 rounded-2xl">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-montserrat font-bold text-green-800 mb-2">Vision</h3>
                    <p className="font-open-sans text-green-700">
                      To be the leading wellness community in Southeast Asia
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-montserrat font-bold text-green-800 mb-2">Mission</h3>
                    <p className="font-open-sans text-green-700">
                      Empowering individuals to achieve optimal health through premium nutrition and personalized support
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/our-story"
                  className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors"
                >
                  Our Story
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/mission-values"
                  className="inline-flex items-center border-2 border-green-600 text-green-600 px-6 py-3 rounded-full font-montserrat font-semibold hover:bg-green-600 hover:text-white transition-colors"
                >
                  Mission & Values
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000"
                alt="Wellness team"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-gray-800 p-6 rounded-2xl shadow-lg">
                <p className="font-montserrat font-bold text-2xl">10,000+</p>
                <p className="font-open-sans text-sm">Lives Transformed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Why Choose Sense of Siam?
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              What sets us apart in the wellness industry
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-2xl mb-6 group-hover:bg-green-200 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-montserrat font-bold">15+</div>
              <div className="font-open-sans text-green-200">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-montserrat font-bold">10K+</div>
              <div className="font-open-sans text-green-200">Happy Customers</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-montserrat font-bold">500+</div>
              <div className="font-open-sans text-green-200">Success Stories</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-montserrat font-bold">98%</div>
              <div className="font-open-sans text-green-200">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Join Our Wellness Community?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Whether you're looking to transform your health or build a successful business, 
            we're here to guide you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Explore Products
            </Link>
            <Link
              to="/business-opportunity"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Start Your Business
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;