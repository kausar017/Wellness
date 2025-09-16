import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Download, BarChart3, DollarSign, Calendar, MessageCircle, Phone, Mail, LogIn, Book, Users, Target, Award, TrendingUp } from 'lucide-react';

const DistributorSupport = () => {
  const supportResources = [
    {
      icon: <Book className="h-8 w-8 text-blue-600" />,
      title: "Training Materials Library",
      description: "Access comprehensive training courses, product guides, and certification programs",
      features: [
        "Video training modules",
        "Product certification courses", 
        "Sales technique workshops",
        "Success mindset training"
      ]
    },
    {
      icon: <Download className="h-8 w-8 text-green-600" />,
      title: "Marketing Asset Downloads",
      description: "Professional marketing materials, brochures, and digital assets for your business",
      features: [
        "High-quality product images",
        "Social media templates",
        "Presentation slides",
        "Print-ready brochures"
      ]
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-purple-600" />,
      title: "Sales Tracking Tools",
      description: "Monitor your performance with advanced analytics and reporting tools",
      features: [
        "Real-time sales dashboard",
        "Customer tracking system",
        "Goal setting & monitoring",
        "Performance analytics"
      ]
    },
    {
      icon: <DollarSign className="h-8 w-8 text-orange-600" />,
      title: "Commission Reports",
      description: "Detailed commission statements and earnings tracking with transparent reporting",
      features: [
        "Monthly commission statements",
        "Bonus tracking",
        "Team volume reports",
        "Tax documentation"
      ]
    },
    {
      icon: <Calendar className="h-8 w-8 text-red-600" />,
      title: "Event Calendar",
      description: "Stay updated with training events, webinars, and recognition ceremonies",
      features: [
        "Upcoming training sessions",
        "Recognition events",
        "Product launches",
        "Team meetings"
      ]
    }
  ];

  const quickSupport = [
    {
      icon: <MessageCircle className="h-6 w-6 text-green-600" />,
      title: "Live Chat Available",
      description: "Instant support for urgent questions and technical issues",
      availability: "Mon-Fri, 8AM-8PM",
      action: "Start Chat"
    },
    {
      icon: <MessageCircle className="h-6 w-6 text-blue-600" />,
      title: "WhatsApp Support",
      description: "Direct messaging for quick questions and mobile support",
      availability: "+66 8X-XXX-XXXX",
      action: "Message Now"
    },
    {
      icon: <Phone className="h-6 w-6 text-purple-600" />,
      title: "Distributor Hotline",
      description: "Dedicated phone line for distributor-specific support",
      availability: "+66 2-XXX-XXXX",
      action: "Call Now"
    },
    {
      icon: <Mail className="h-6 w-6 text-orange-600" />,
      title: "Email Support",
      description: "Detailed assistance for complex questions and documentation",
      availability: "support@senseofsiam.com",
      action: "Send Email"
    }
  ];

  const successMetrics = [
    { number: "500+", label: "Active Distributors", icon: <Users className="h-6 w-6 text-blue-600" /> },
    { number: "98%", label: "Satisfaction Rate", icon: <Target className="h-6 w-6 text-green-600" /> },
    { number: "24/7", label: "Support Available", icon: <Shield className="h-6 w-6 text-purple-600" /> },
    { number: "₿2.5M+", label: "Commissions Paid", icon: <Award className="h-6 w-6 text-yellow-600" /> }
  ];

  const trainingPrograms = [
    {
      title: "New Distributor Onboarding",
      duration: "Week 1-2",
      description: "Complete foundation training covering products, compensation, and initial business setup",
      modules: ["Product Knowledge 101", "Compensation Plan Overview", "Getting Your First Sales", "Building Your Network"]
    },
    {
      title: "Advanced Sales Training",
      duration: "Month 2-3",
      description: "Advanced techniques for customer acquisition, retention, and team building strategies",
      modules: ["Advanced Sales Techniques", "Customer Psychology", "Objection Handling", "Follow-up Systems"]
    },
    {
      title: "Leadership Development",
      duration: "Month 4+",
      description: "Leadership skills development for building and managing successful teams",
      modules: ["Team Building", "Coaching & Mentoring", "Recognition Programs", "Long-term Vision"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-32 bg-gradient-to-r from-green-800 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="h-16 w-16 text-green-200 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-montserrat font-bold mb-6">
            Distributor Success Center
          </h1>
          <p className="text-xl md:text-2xl font-open-sans max-w-3xl mx-auto leading-relaxed">
            Access exclusive resources, training materials, and support designed specifically for our business partners
          </p>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {successMetrics.map((metric, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-center mb-3">
                  {metric.icon}
                </div>
                <div className="text-3xl md:text-4xl font-montserrat font-bold text-gray-800">
                  {metric.number}
                </div>
                <div className="font-open-sans text-gray-600 text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Resources */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Comprehensive Support Resources
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Everything you need to build and grow your successful business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportResources.slice(0, 3).map((resource, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mb-6">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {resource.title}
                </h3>
                <p className="font-open-sans text-gray-600 mb-6">
                  {resource.description}
                </p>
                <ul className="space-y-2">
                  {resource.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {supportResources.slice(3, 5).map((resource, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-center justify-center w-16 h-16 bg-gray-50 rounded-2xl mb-6">
                  {resource.icon}
                </div>
                <h3 className="text-xl font-montserrat font-bold text-gray-800 mb-4">
                  {resource.title}
                </h3>
                <p className="font-open-sans text-gray-600 mb-6">
                  {resource.description}
                </p>
                <ul className="space-y-2">
                  {resource.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Structured Training Programs
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Step-by-step training designed to accelerate your success
            </p>
          </div>

          <div className="space-y-8">
            {trainingPrograms.map((program, index) => (
              <div key={index} className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 border border-green-200">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="lg:col-span-2">
                    <div className="flex items-center mb-4">
                      <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-montserrat font-bold mr-4">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-montserrat font-bold text-gray-800">
                        {program.title}
                      </h3>
                      <span className="ml-4 bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-montserrat font-semibold">
                        {program.duration}
                      </span>
                    </div>
                    <p className="font-open-sans text-gray-600 leading-relaxed mb-6">
                      {program.description}
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h4 className="font-montserrat font-semibold text-gray-800 mb-3">Training Modules:</h4>
                    <ul className="space-y-2">
                      {program.modules.map((module, idx) => (
                        <li key={idx} className="flex items-center text-sm font-open-sans text-gray-600">
                          <TrendingUp className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                          {module}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Support */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-4">
              Quick Support Options
            </h2>
            <p className="text-xl font-open-sans text-gray-600">
              Get immediate help when you need it most
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickSupport.map((support, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-gray-50 rounded-xl mb-4 mx-auto">
                  {support.icon}
                </div>
                <h3 className="text-lg font-montserrat font-bold text-gray-800 mb-2">
                  {support.title}
                </h3>
                <p className="font-open-sans text-gray-600 text-sm mb-4">
                  {support.description}
                </p>
                <p className="font-montserrat font-semibold text-green-600 text-sm mb-4">
                  {support.availability}
                </p>
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-full font-montserrat font-semibold text-sm hover:bg-green-700 transition-colors">
                  {support.action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Access */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-montserrat font-bold">
                Access Your Distributor Dashboard
              </h2>
              <p className="text-xl font-open-sans leading-relaxed">
                Your personal command center for tracking sales, managing customers, accessing training materials, 
                and monitoring your business growth with real-time analytics.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <BarChart3 className="h-6 w-6 text-blue-200 mr-3" />
                  <span className="font-open-sans">Real-time performance dashboard</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-6 w-6 text-blue-200 mr-3" />
                  <span className="font-open-sans">Customer management system</span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-6 w-6 text-blue-200 mr-3" />
                  <span className="font-open-sans">Commission tracking and reports</span>
                </div>
                <div className="flex items-center">
                  <Download className="h-6 w-6 text-blue-200 mr-3" />
                  <span className="font-open-sans">Marketing materials library</span>
                </div>
              </div>

              <button className="inline-flex items-center bg-yellow-400 text-gray-800 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-yellow-300 transition-colors shadow-lg">
                <LogIn className="mr-2 h-5 w-5" />
                Access Your Dashboard
              </button>
            </div>

            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <div className="bg-white rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-montserrat font-bold text-gray-800">Dashboard Preview</h3>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                      <span className="font-open-sans text-sm text-gray-600">This Month's Sales</span>
                      <span className="font-montserrat font-bold text-green-600">₿25,400</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-open-sans text-sm text-gray-600">Team Volume</span>
                      <span className="font-montserrat font-bold text-blue-600">₿78,900</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                      <span className="font-open-sans text-sm text-gray-600">Commission Earned</span>
                      <span className="font-montserrat font-bold text-purple-600">₿12,150</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-montserrat font-bold text-gray-800 mb-6">
            Ready to Accelerate Your Success?
          </h2>
          <p className="text-xl font-open-sans text-gray-600 mb-10 max-w-3xl mx-auto">
            Access all these resources and more in your distributor portal. If you're not yet a distributor, 
            now is the perfect time to start your wellness business journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-600 text-white px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-700 transition-colors shadow-lg">
              Login to Dashboard
            </button>
            <Link
              to="/business-inquiry"
              className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-montserrat font-bold text-lg hover:bg-green-600 hover:text-white transition-colors"
            >
              Become a Distributor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DistributorSupport;