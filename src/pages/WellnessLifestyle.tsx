import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, Sparkles } from 'lucide-react';

const WellnessLifestyle = () => {
  const blogPosts = [
    {
      title: "5 Morning Rituals for Radiant Skin",
      excerpt: "Start your day with these simple yet powerful morning routines that will transform your skin health and boost your natural glow.",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      category: "Skincare Rituals",
      link: "/skincare-rituals",
      icon: <Sparkles className="h-5 w-5" />
    },
    {
      title: "Thai Wellness Secrets for Modern Life",
      excerpt: "Discover ancient Thai wellness practices that complement modern nutrition and help you achieve holistic health and balance.",
      image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      category: "Thai Wellness Tips",
      link: "/thai-wellness-tips",
      icon: <Leaf className="h-5 w-5" />
    },
    {
      title: "Building Your Home Spa Experience",
      excerpt: "Transform your bathroom into a luxurious spa sanctuary with our expert tips and product recommendations for ultimate relaxation.",
      image: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=400&h=300",
      category: "Self-Care at Home",
      link: "/self-care-at-home",
      icon: <Heart className="h-5 w-5" />
    }
  ];

  const categories = [
    {
      title: "Skincare Rituals",
      description: "Daily and weekly skincare routines for healthy, glowing skin",
      icon: <Sparkles className="h-12 w-12 text-green-600" />,
      link: "/skincare-rituals",
      color: "from-green-400 to-green-600"
    },
    {
      title: "Thai Wellness Tips",
      description: "Ancient wisdom meets modern wellness practices",
      icon: <Leaf className="h-12 w-12 text-emerald-600" />,
      link: "/thai-wellness-tips",
      color: "from-emerald-400 to-emerald-600"
    },
    {
      title: "Self-Care at Home",
      description: "Create your personal wellness sanctuary",
      icon: <Heart className="h-12 w-12 text-pink-600" />,
      link: "/self-care-at-home",
      color: "from-pink-400 to-pink-600"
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
            Wellness Lifestyle
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Discover the art of holistic wellness through Thai traditions, modern nutrition, and mindful self-care
          </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Explore Wellness Topics
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Dive deep into specific areas of wellness that interest you most
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="p-8 text-center">
                  <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${category.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4 group-hover:text-green-600 transition-colors">
                    {category.title}
                  </h3>
                  <p className="font-open-sans text-gray-600 leading-relaxed mb-6">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-center text-green-600 font-montserrat font-semibold">
                    Explore
                    <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Featured Articles
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Our most popular wellness insights and tips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <div className="bg-green-100 p-2 rounded-lg mr-3">
                      {post.icon}
                    </div>
                    <span className="text-sm font-montserrat font-semibold text-green-600 uppercase tracking-wide">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="font-open-sans text-gray-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <Link
                    to={post.link}
                    className="inline-flex items-center text-green-600 font-montserrat font-semibold hover:text-green-700 transition-colors"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Philosophy */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Our Wellness Philosophy
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Wellness is not just about products—it's about creating sustainable habits that nourish your body, mind, and spirit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Holistic Health</h3>
              <p className="font-open-sans text-green-100 text-sm">Body, mind, and spirit working in harmony</p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Natural Balance</h3>
              <p className="font-open-sans text-green-100 text-sm">Ancient wisdom meets modern science</p>
            </div>

            <div className="text-center">
              <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-yellow-300" />
              </div>
              <h3 className="text-xl font-montserrat font-bold mb-2">Sustainable Living</h3>
              <p className="font-open-sans text-green-100 text-sm">Wellness habits that last a lifetime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Stay Inspired
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Get weekly wellness tips, Thai wellness insights, and exclusive content delivered to your inbox
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="bg-green-600 text-white px-8 py-3 rounded-full font-montserrat font-semibold hover:bg-green-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WellnessLifestyle;