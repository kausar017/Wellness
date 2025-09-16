import React from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, Calendar, UserCheck, Gift, Headphones, Star, ArrowRight, CheckCircle } from 'lucide-react';

const JoinCommunity = () => {
  const communityBenefits = [
    {
      icon: <BookOpen className="h-12 w-12 text-blue-600" />,
      title: "Free Training & Support",
      description: "Access comprehensive training materials, webinars, and educational resources to build your knowledge and skills",
      details: ["Product training modules", "Sales technique workshops", "Business strategy sessions", "Success mindset coaching"]
    },
    {
      icon: <Gift className="h-12 w-12 text-purple-600" />,
      title: "Marketing Materials Provided",
      description: "Professional marketing assets, brochures, and digital content to help you promote products and opportunity effectively",
      details: ["Professional brochures", "Social media graphics", "Email templates", "Product presentation slides"]
    },
    {
      icon: <Calendar className="h-12 w-12 text-green-600" />,
      title: "Monthly Team Events",
      description: "Regular community gatherings, training sessions, and recognition events to keep you motivated and connected",
      details: ["Weekly team calls", "Monthly success workshops", "Quarterly celebrations", "Annual convention access"]
    },
    {
      icon: <UserCheck className="h-12 w-12 text-orange-600" />,
      title: "Personal Mentor Assigned",
      description: "Get paired with an experienced distributor who will guide you through your journey and answer all your questions",
      details: ["One-on-one mentorship", "Weekly check-ins", "Goal setting sessions", "Personalized action plans"]
    },
    {
      icon: <Headphones className="h-12 w-12 text-red-600" />,
      title: "Online Success Tools",
      description: "Access to digital platforms, apps, and tools designed to streamline your business operations and track progress",
      details: ["Business tracking apps", "Customer management tools", "Order processing systems", "Performance analytics"]
    }
  ];

  const gettingStarted = [
    {
      step: 1,
      title: "Complete Application Form",
      description: "Fill out our simple online application with your basic information and business interests",
      time: "5 minutes"
    },
    {
      step: 2,
      title: "Attend Orientation Session",
      description: "Join our virtual orientation to learn about the business model, compensation plan, and support system",
      time: "1 hour"
    },
    {
      step: 3,
      title: "Choose Starter Pack",
      description: "Select the starter package that best fits your goals and budget from our available options",
      time: "15 minutes"
    },
    {
      step: 4,
      title: "Begin Your Training",
      description: "Start your comprehensive training program with access to all learning materials and resources",
      time: "Week 1"
    },
    {
      step: 5,
      title: "Launch Your Business",
      description: "Go live with your business with full support from your mentor and the community",
      time: "Week 2"
    }
  ];

  const testimonials = [
    {
      name: "Jennifer K.",
      role: "New Distributor",
      text: "The community support has been incredible. My mentor helped me earn my first $500 in just two weeks!",
      image: "https://images.pexels.com/photos/3768113/pexels-photo-3768113.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      result: "First $500 earned"
    },
    {
      name: "David M.",
      role: "Team Leader",
      text: "I love how the training materials made everything so clear. The marketing tools save me hours every week.",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      result: "Team of 25 members"
    },
    {
      name: "Sarah L.",
      role: "Success Story",
      text: "From zero experience to consistent monthly income. The community truly cares about your success!",
      image: "https://images.pexels.com/photos/3768911/pexels-photo-3768911.jpeg?auto=compress&cs=tinysrgb&w=150&h=150",
      result: "₿15,000 monthly"
    }
  ];

  const faqs = [
    {
      question: "How much does it cost to join?",
      answer: "Starter packages begin at ฿3,500 and include products, training materials, and business tools. Various options available to fit different budgets."
    },
    {
      question: "How much time do I need to invest?",
      answer: "You can start part-time with just 5-10 hours per week. Many successful distributors began while maintaining their full-time jobs."
    },
    {
      question: "Do I need sales experience?",
      answer: "No experience necessary! Our comprehensive training program teaches you everything you need to know, and you'll have ongoing mentorship support."
    },
    {
      question: "What support will I receive?",
      answer: "You'll receive personal mentorship, training materials, marketing tools, team events, and access to our success community."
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
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/90 to-green-600/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-montserrat font-bold text-white mb-6">
            Welcome to the Sense of Siam Family
          </h1>
          <p className="text-xl md:text-2xl font-open-sans text-white max-w-3xl mx-auto leading-relaxed mb-8">
            Join thousands of wellness entrepreneurs who are building successful businesses while transforming lives
          </p>
          <div className="bg-yellow-400 text-gray-800 inline-flex items-center px-6 py-3 rounded-full font-montserrat font-bold text-lg mb-6">
            <Users className="h-6 w-6 mr-2" />
            Limited Spots Available
          </div>
        </div>
      </section>

      {/* Community Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-montserrat font-bold text-gray-800 mb-4">
              Community Benefits
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Everything you need to succeed is provided from day one
            </p>
          </div>

          <div className="space-y-12">
            {communityBenefits.map((benefit, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className="bg-gray-100 p-4 rounded-2xl">
                      {benefit.icon}
                    </div>
                    <h3 className="text-3xl font-montserrat font-bold text-gray-800">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-lg font-open-sans text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {benefit.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                        <span className="font-open-sans text-gray-600">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                  <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-8 shadow-lg">
                    <img
                      src="https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=600&h=400"
                      alt={benefit.title}
                      className="w-full h-64 object-cover rounded-xl shadow-md"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Getting Started Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Getting Started is Simple
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Follow these 5 easy steps to join our community
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>
            
            <div className="space-y-8">
              {gettingStarted.map((step, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                    <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center mb-4">
                        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-montserrat font-bold text-xl mr-4">
                          {step.step}
                        </div>
                        <div>
                          <h3 className="text-xl font-montserrat font-bold text-gray-800">
                            {step.title}
                          </h3>
                          <p className="text-green-600 font-open-sans text-sm">
                            Time needed: {step.time}
                          </p>
                        </div>
                      </div>
                      <p className="font-open-sans text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="w-6 h-6 bg-green-600 rounded-full border-4 border-white shadow-lg relative z-10"></div>
                  </div>
                  
                  <div className="w-full md:w-5/12"></div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/business-inquiry"
              className="inline-flex items-center bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg"
            >
              Join Now - Limited Spots Available
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold mb-4">
              New Member Success Stories
            </h2>
            <p className="text-xl font-open-sans">
              See how our community support helped these members succeed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-montserrat font-bold text-white text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-green-200 font-open-sans text-sm">
                      {testimonial.role}
                    </p>
                    <p className="text-yellow-300 font-open-sans font-semibold text-sm">
                      {testimonial.result}
                    </p>
                  </div>
                </div>
                
                <p className="font-playfair italic text-white/90 leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>
                
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Get answers to common questions about joining our community
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors">
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {faq.question}
                </h3>
                <p className="font-open-sans text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-open-sans text-gray-600 mb-6">
              Have more questions? We're here to help!
            </p>
            <Link
              to="/general-inquiry"
              className="inline-block border-2 border-green-600 text-green-600 px-8 py-3 rounded-full font-montserrat font-semibold hover:bg-green-600 hover:text-white transition-colors"
            >
              Ask Your Question
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6">
            Don't Wait - Join Today!
          </h2>
          <p className="text-xl font-open-sans mb-10 max-w-3xl mx-auto">
            Limited spots available. Secure your place in our next training cohort starting this month.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-green-600 rounded-2xl p-6">
              <h3 className="text-2xl font-montserrat font-bold mb-2">This Month</h3>
              <p className="font-open-sans">Join our September cohort</p>
            </div>
            <div className="bg-yellow-500 text-gray-800 rounded-2xl p-6">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Bonus Included</h3>
              <p className="font-open-sans">Extra training materials worth ฿2,000</p>
            </div>
            <div className="bg-purple-600 rounded-2xl p-6">
              <h3 className="text-2xl font-montserrat font-bold mb-2">Fast Start</h3>
              <p className="font-open-sans">Begin earning within 2 weeks</p>
            </div>
          </div>

          <Link
            to="/business-inquiry"
            className="inline-flex items-center bg-green-600 text-white px-12 py-5 rounded-full font-montserrat font-bold text-xl hover:bg-green-700 transition-colors shadow-xl transform hover:scale-105"
          >
            Secure Your Spot Now
            <ArrowRight className="ml-3 h-6 w-6" />
          </Link>

          <p className="font-open-sans text-gray-300 mt-6 text-sm">
            * Limited time offer. Spots are filling up quickly.
          </p>
        </div>
      </section>
    </div>
  );
};

export default JoinCommunity;