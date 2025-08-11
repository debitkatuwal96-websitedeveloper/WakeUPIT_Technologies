import { FaCode, FaServer, FaShieldAlt, FaUserTie, FaGraduationCap } from 'react-icons/fa';
import Footer from '../components/Footer';

const Careers = () => {
  const openPositions = [
    {
      id: 1,
      title: "Senior MERN Stack Developer",
      type: "Full-time",
      location: "Remote",
      department: "Development",
      description: "Lead the development of secure, scalable web applications using the MERN stack.",
      skills: ["React", "Node.js", "MongoDB", "Express", "TypeScript"],
      icon: <FaCode className="text-3xl text-blue-600" />
    },
    {
      id: 2,
      title: "DevOps Engineer",
      type: "Full-time",
      location: "Hybrid",
      department: "Operations",
      description: "Implement and maintain CI/CD pipelines and cloud infrastructure for our projects.",
      skills: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
      icon: <FaServer className="text-3xl text-blue-600" />
    },
    {
      id: 3,
      title: "Security Specialist",
      type: "Contract",
      location: "Remote",
      department: "Security",
      description: "Conduct security audits and implement best practices across all projects.",
      skills: ["OWASP", "Penetration Testing", "JWT", "OAuth", "CSP"],
      icon: <FaShieldAlt className="text-3xl text-blue-600" />
    },
    {
      id: 4,
      title: "Technical Trainer",
      type: "Part-time",
      location: "On-site",
      department: "Education",
      description: "Develop and deliver MERN stack training programs for students and professionals.",
      skills: ["Teaching", "Curriculum Development", "MERN Stack", "Public Speaking"],
      icon: <FaGraduationCap className="text-3xl text-blue-600" />
    }
  ];

  const benefits = [
    {
      title: "Competitive Compensation",
      description: "Salary and benefits that match your skills and experience"
    },
    {
      title: "Flexible Work Options",
      description: "Remote, hybrid, or on-site - choose what works for you"
    },
    {
      title: "Learning Budget",
      description: "Annual allowance for courses, books, and conferences"
    },
    {
      title: "Health & Wellness",
      description: "Comprehensive medical coverage and wellness programs"
    },
    {
      title: "Cutting-Edge Tech",
      description: "Work with the latest tools and technologies"
    },
    {
      title: "Growth Opportunities",
      description: "Clear career paths and mentorship programs"
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Careers at <span className="text-blue-200">WakeUpIT</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Build the future of web development with our talented team
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Join Our Team?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're building more than software - we're creating opportunities for growth, innovation, and impact.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all border-l-4 border-blue-500"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Open Positions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore opportunities to join our growing team
            </p>
          </div>

          <div className="space-y-6">
            {openPositions.map((position) => (
              <div 
                key={position.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-shrink-0">
                      {position.icon}
                    </div>
                    <div className="flex-grow">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                        <h3 className="text-xl font-bold text-gray-800">{position.title}</h3>
                        <div className="flex items-center gap-3 mt-2 md:mt-0">
                          <span className="bg-blue-100 text-blue-600 text-sm px-3 py-1 rounded-full">
                            {position.type}
                          </span>
                          <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full">
                            {position.location}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">{position.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {position.skills.map((skill, idx) => (
                          <span 
                            key={idx}
                            className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Don't see the perfect role? We're always looking for talented individuals.
            </p>
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              Submit General Application
            </button>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Culture</h2>
            <p className="text-lg text-gray-600 mb-6">
              At WakeUpIT, we foster a culture of collaboration, continuous learning, and innovation. 
              Our team values diversity, creativity, and technical excellence.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              We believe in work-life balance and provide the flexibility our team needs to do their 
              best work while maintaining personal wellbeing.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4">
                  <FaUserTie className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Professional Growth</h3>
                  <p className="text-gray-600">Regular training sessions and mentorship programs</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4">
                  <FaCode className="text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Tech Excellence</h3>
                  <p className="text-gray-600">Weekly tech talks and code review sessions</p>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-xl">
            <img 
              src="/images/teamculture.jpg" 
              alt="Our team culture" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Join Our Team?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We're excited to hear from talented developers who share our passion for building secure, innovative web solutions.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            View All Open Positions
          </button>
        </div>
      </section>
    </div>


    {/* Footer */}
    <Footer />
    </>
  );
};

export default Careers;