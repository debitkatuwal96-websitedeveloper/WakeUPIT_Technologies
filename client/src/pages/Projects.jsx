import { useState } from 'react';
import { FaCode, FaServer, FaShieldAlt, FaFilter, FaExternalLinkAlt } from 'react-icons/fa';
import Footer from '../components/Footer';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const projectCategories = [
    'All',
    'Web Applications',
    'APIs',
    'Security',
    'E-commerce',
    'Enterprise'
  ];

  const projects = [
    {
      title: 'Healthcare Portal',
      description: 'HIPAA-compliant patient management system with secure data encryption and role-based access control.',
      category: 'Web Applications',
      technologies: ['React', 'Node.js', 'MongoDB', 'JWT Auth'],
      image: '/images/!Health.jpg',
      link: '#'
    },
    {
      title: 'Inventory Management API',
      description: 'RESTful API for retail inventory tracking with real-time updates and reporting features.',
      category: 'APIs',
      technologies: ['Express.js', 'MongoDB', 'Redis', 'Swagger'],
      image: '/images/2inventory.jpg',
      link: '#'
    },
    {
      title: 'Security Audit Dashboard',
      description: 'Penetration testing results visualization tool with vulnerability tracking and reporting.',
      category: 'Security',
      technologies: ['React', 'D3.js', 'Node.js', 'OWASP ZAP'],
      image: '/images/3security.jpg',
      link: '#'
    },
    {
      title: 'E-learning Platform',
      description: 'Interactive course delivery system with progress tracking and certification.',
      category: 'E-commerce',
      technologies: ['MERN Stack', 'Stripe', 'WebSockets'],
      image: '/images/4elearning.jpg',
      link: '#'
    },
    {
      title: 'Enterprise Resource Planning',
      description: 'Custom ERP solution for manufacturing with inventory, HR, and accounting modules.',
      category: 'Enterprise',
      technologies: ['Microservices', 'React', 'MongoDB', 'Kubernetes'],
      image: '/images/enter.jpg',
      link: '#'
    },
    {
      title: 'Payment Gateway Integration',
      description: 'Secure payment processing system with multiple provider support and fraud detection.',
      category: 'Security',
      technologies: ['Node.js', 'PCI DSS', 'Encryption', 'Fraud Detection'],
      image: '/images/6payment.jpg',
      link: '#'
    }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-blue-200">Projects</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Explore our portfolio of secure MERN stack applications and solutions
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="flex items-center text-gray-700 mr-4">
            <FaFilter className="mr-2" /> Filter:
          </span>
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-full transition-all ${activeFilter === category 
                ? 'bg-blue-600 text-white' 
                : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                  <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs rounded-full mt-1">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a 
                  href={project.link} 
                  className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                >
                  View Project <FaExternalLinkAlt />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-medium text-gray-700">No projects found in this category</h3>
            <button 
              onClick={() => setActiveFilter('All')}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              View all projects
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Have a Project in Mind?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can build a secure, scalable solution for your needs.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Get a Free Consultation
          </button>
        </div>
      </section>
    </div>



    {/* Footer */}
    <Footer />
    </>
  );
};

export default Projects;