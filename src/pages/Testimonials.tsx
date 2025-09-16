import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah L.",
      age: 35,
      type: "customer",
      text: "These products changed my skin completely. In just 3 months, I look 10 years younger!",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "Before/After Results",
      product: "Skincare Collection"
    },
    {
      name: "Mike T.",
      location: "Bangkok",
      type: "distributor",
      text: "I've built a 6-figure business with Sense of Siam. The support and products are incredible!",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "฿85,000/month",
      product: "Business Opportunity"
    },
    {
      name: "Lisa K.",
      age: 42,
      type: "customer",
      text: "Lost 25 lbs and gained so much confidence. Thank you Sense of Siam!",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "25 lbs lost",
      product: "Formula 1 Shake"
    },
    {
      name: "Porn S.",
      age: 38,
      type: "customer",
      text: "Solved my digestive issues naturally without side effects. Finally found products that work for Asian digestion!",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "Digestive Health",
      product: "Herbal Aloe Concentrate"
    },
    {
      name: "Arun P.",
      location: "Chiang Mai",
      type: "distributor",
      text: "From part-time to full-time income in 8 months. The training and mentorship are exceptional.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "Part-time to Full-time",
      product: "Business Opportunity"
    },
    {
      name: "May L.",
      age: 29,
      type: "customer",
      text: "My whole family drinks the aloe concentrate daily for better health. It's become part of our routine!",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      indicator: "Family Wellness",
      product: "Herbal Aloe Concentrate"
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
            Success Stories
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed">
            Real results from real people transforming their lives with Sense of Siam
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Customer & Distributor Success Stories
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Discover how Sense of Siam has transformed lives across Thailand
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 font-playfair italic text-lg mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-montserrat font-semibold text-gray-800">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 font-open-sans">
                      {testimonial.age ? `${testimonial.age} years old` : testimonial.location}
                    </div>
                    <div className="text-xs text-green-600 font-montserrat font-semibold uppercase tracking-wide">
                      {testimonial.type === 'distributor' ? 'Distributor' : 'Customer'}
                    </div>
                  </div>
                </div>
                <div className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-montserrat font-semibold text-center mb-3">
                  {testimonial.indicator}
                </div>
                <div className="text-center">
                  <span className="bg-yellow-400 text-gray-800 px-3 py-1 rounded-full text-xs font-montserrat font-semibold">
                    {testimonial.product}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-montserrat font-bold mb-6">
              Our Impact in Numbers
            </h2>
            <p className="text-xl font-open-sans max-w-3xl mx-auto">
              Real results that speak for themselves
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-montserrat font-bold text-yellow-400 mb-2">98%</div>
              <p className="font-open-sans text-green-100">Customer Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-montserrat font-bold text-yellow-400 mb-2">500+</div>
              <p className="font-open-sans text-green-100">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-montserrat font-bold text-yellow-400 mb-2">50+</div>
              <p className="font-open-sans text-green-100">Active Distributors</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-montserrat font-bold text-yellow-400 mb-2">4.9/5</div>
              <p className="font-open-sans text-green-100">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Join thousands of satisfied customers and successful distributors who've transformed their lives with Sense of Siam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/hero-collection"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Shop Products
            </a>
            <a
              href="/business-inquiry"
              className="bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
            >
              Start Your Business
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;