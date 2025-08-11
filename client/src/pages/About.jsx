import { FaUsers, FaChartLine, FaShieldAlt, FaLightbulb, FaCode } from 'react-icons/fa';
import Footer from '../components/Footer';

const About = () => {
  const stats = [
    { value: "50+", label: "Projects Completed" },
    { value: "10+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
    { value: "200+", label: "Students Trained" }
  ];

  const values = [
    {
      icon: <FaShieldAlt className="text-4xl text-blue-600" />,
      title: "Security First",
      description: "We build with security as a core principle, not an afterthought."
    },
    {
      icon: <FaLightbulb className="text-4xl text-blue-600" />,
      title: "Innovation Driven",
      description: "We stay ahead of the curve with cutting-edge technologies."
    },
    {
      icon: <FaUsers className="text-4xl text-blue-600" />,
      title: "Client Focused",
      description: "Your success is our success - we partner with you every step of the way."
    },
    {
      icon: <FaCode className="text-4xl text-blue-600" />,
      title: "Technical Excellence",
      description: "Our team maintains the highest standards in code quality and architecture."
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-blue-200">WakeUpIT Technologies</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Pioneering secure MERN stack solutions since 2015
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Journey</h2>
            <p className="text-lg text-gray-600 mb-6">
              Founded in 2015, WakeUpIT Technologies began as a small team of passionate full-stack developers with a vision to build secure, scalable web applications. What started as a boutique development shop has grown into a premier MERN stack specialist company.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Over the years, we've helped startups and enterprises transform their ideas into robust digital products while maintaining an uncompromising focus on security and performance.
            </p>
            <p className="text-lg text-gray-600">
              Today, we're expanding our mission to include training the next generation of developers through our upcoming MERN stack training programs.
            </p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-xl">
            <img 
              src="/images/OUrteam.jpg" 
              alt="Our team working together" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-700">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all text-center"
            >
              <div className="flex justify-center mb-4">
                {value.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Meet Our Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src="/images/roshan.jpg" alt="CEO" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">Roshan Katuwal</h3>
                <p className="text-blue-600 mb-3">CEO & Founder</p>
                <p className="text-gray-600">
                  With 15 years in full-stack development, Alex leads our technical vision and company strategy.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src="/images/AshishPageni.jpg" alt="CTO" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">Ashish Pageni</h3>
                <p className="text-blue-600 mb-3">CTO</p>
                <p className="text-gray-600">
                  Security specialist and OWASP contributor, ensuring all our solutions meet the highest standards.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src="/images/Ceo.jpg" alt="Training Director" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800">James Wilson</h3>
                <p className="text-blue-600 mb-3">Training Director</p>
                <p className="text-gray-600">
                  Leads our education initiatives with a passion for mentoring new developers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Build With Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you need development services or training, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Meet Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
    {/* Footer */}
    <Footer />
    </>
  );
};

export default About;