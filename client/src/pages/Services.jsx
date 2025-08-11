import { FaShieldAlt, FaDatabase, FaServer, FaReact, FaCode, FaLock, FaArrowRight } from 'react-icons/fa';
import Footer from '../components/Footer';

//https://themeforest.net/category/all
const Services = () => {
  // Services data
  const services = [
    {
      name: 'MongoDB Development',
      description: 'Secure, scalable NoSQL database solutions with encryption at rest and proper access controls.',
      icon: <FaDatabase className="text-4xl text-blue-600" />,
      features: [
        'Schema design & optimization',
        'Data migration services',
        'Performance tuning',
        'Backup & recovery solutions'
      ]
    },
    {
      name: 'Express.js APIs',
      description: 'Robust backend services with built-in security middleware and rate limiting.',
      icon: <FaServer className="text-4xl text-blue-600" />,
      features: [
        'RESTful API development',
        'Authentication integration',
        'Middleware configuration',
        'Error handling systems'
      ]
    },
    {
      name: 'React.js Applications',
      description: 'Secure single-page applications with XSS protection and CSP compliance.',
      icon: <FaReact className="text-4xl text-blue-600" />,
      features: [
        'Component-based architecture',
        'State management',
        'Performance optimization',
        'Progressive Web Apps'
      ]
    },
    {
      name: 'Node.js Services',
      description: 'High-performance server-side JavaScript applications with proper security configurations.',
      icon: <FaCode className="text-4xl text-blue-600" />,
      features: [
        'Microservices architecture',
        'Real-time applications',
        'CLI tool development',
        'Worker processes'
      ]
    },
    {
      name: 'Web Security Audits',
      description: 'Comprehensive security assessments to identify and fix vulnerabilities.',
      icon: <FaLock className="text-4xl text-blue-600" />,
      features: [
        'Penetration testing',
        'OWASP Top 10 compliance',
        'Security headers configuration',
        'Vulnerability scanning'
      ]
    },
    {
      name: 'Full-Stack MERN',
      description: 'End-to-end development of secure web applications using the complete MERN stack.',
      icon: <FaShieldAlt className="text-4xl text-blue-600" />,
      features: [
        'Complete project development',
        'DevOps integration',
        'CI/CD pipeline setup',
        'Performance monitoring'
      ]
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-blue-200">Services</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Comprehensive MERN stack development and web security solutions tailored to your needs
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="mr-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                </div>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <button className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
                  Learn more <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security Focus Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Security-First <span className="text-blue-400">Approach</span>
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                Every project we undertake begins with security considerations. We implement best practices throughout the development lifecycle to ensure your application is protected from modern threats.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-blue-600 rounded-full p-2 mr-4">
                    <FaLock className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">OWASP Compliance</h4>
                    <p className="text-gray-400">All projects follow OWASP Top 10 security standards</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 rounded-full p-2 mr-4">
                    <FaShieldAlt className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Regular Audits</h4>
                    <p className="text-gray-400">Continuous security testing throughout development</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-blue-600 rounded-full p-2 mr-4">
                    <FaDatabase className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Data Protection</h4>
                    <p className="text-gray-400">Encryption at rest and in transit for sensitive data</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="/images/security.jpg"     //security-illustration
                alt="Security Illustration" 
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Build Something Secure?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help with your next MERN stack project.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Get in Touch
          </button>
        </div>
      </section>
    </div>
    <Footer />
    </>
  );
};

export default Services;