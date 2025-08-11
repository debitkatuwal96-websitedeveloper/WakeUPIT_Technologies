import { useState, useEffect } from 'react';
import { FaArrowRight, FaArrowLeft, FaPlay, FaUserTie, FaLaptopCode, FaChartLine, FaStar } from 'react-icons/fa';
import Footer from '../components/Footer';

const Home = () => {
  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [
    '/images/Code.jpg',
    '/images/Secuuurity.jpg',
    '/images/Mernn.jpg',
  ];

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Stats counter animation
  const [stats, setStats] = useState({
    projects: 0,
    experience: 0,
    students: 0,
    satisfaction: 0
  });

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();
    
    const animateCounters = () => {
      const progress = Math.min(1, (Date.now() - startTime) / duration);
      
      setStats({
        projects: Math.floor(progress * 50),
        experience: Math.floor(progress * 10),
        students: Math.floor(progress * 200),
        satisfaction: progress === 1 ? 100 : Math.floor(progress * 95)
      });
      
      if (progress < 1) requestAnimationFrame(animateCounters);
    };
    
    animateCounters();
  }, []);

  // Data arrays
  const services = [
    { name: 'MongoDB', description: 'Secure NoSQL solutions with encryption at rest', icon: '📊' },
    { name: 'Express.js', description: 'Robust APIs with security middleware built-in', icon: '🚀' },
    { name: 'React.js', description: 'SPAs with XSS protection and CSP compliance', icon: '⚛️' },
    { name: 'Node.js', description: 'High-performance servers with rate limiting', icon: '🖥️' },
    { name: 'Web Security', description: 'Penetration testing & vulnerability audits', icon: '🔒' },
    { name: 'DevOps', description: 'Secure CI/CD pipelines and infrastructure', icon: '🔧' }
  ];

  const features = [
    { title: 'Real Projects', description: 'Work on actual client applications', icon: <FaLaptopCode className="text-4xl mb-4 text-blue-600" /> },
    { title: 'Career Support', description: 'Resume reviews and interview prep', icon: <FaUserTie className="text-4xl mb-4 text-blue-600" /> },
    { title: 'Affordable Pricing', description: 'Quality training without the high cost', icon: <FaChartLine className="text-4xl mb-4 text-blue-600" /> },
    { title: 'MERN-Only Focus', description: 'Deep expertise in one stack', icon: <FaStar className="text-4xl mb-4 text-blue-600" /> }
  ];

  const team = [
    { name: 'Roshan Katuwal', role: 'Lead Full-Stack Dev', bio: '15+ years building secure MERN applications', img: '/images/roshan.jpg' },
    { name: 'Ashish Pageni', role: 'Security Specialist', bio: 'OWASP contributor and pentester', img: '/images/AshishPageni.jpg' },
    { name: 'James Wilson', role: 'Training Director', bio: 'Helped 100+ students transition to dev roles', img: '/images/ceo.jpg' }
  ];

  const testimonials = [
    { name: 'Sarah M.', company: 'TechStart Inc', quote: 'Their security-first approach saved us from potential breaches', img: '/images/ITTRAINER.jpg' },
    { name: 'David L.', company: 'Digital Solutions', quote: 'The team delivered beyond expectations on tight deadlines', img: '/images/MenCyber.jpg' },
    { name: 'Prayog K.', company: 'EduTech', quote: 'Our training program graduates are now leading our dev teams', img: '/images/securityy.jpg' }
  ];

  const blogPosts = [
    { title: 'Securing Your MERN Applications', excerpt: 'Best practices for authentication and authorization', img: '/images/blog1.jpg' },
    { title: 'Performance Optimization Tips', excerpt: 'How we improved our app speed by 300%', img: '/images/blog2.jpg' },
    { title: 'The Future of Full-Stack', excerpt: 'Emerging trends in JavaScript development', img: '/images/blog3.jpg' }
  ];

  const projects = [
    { name: 'Healthcare Portal', description: 'HIPAA-compliant patient management system', img: '/images/Healthcare.jpg', tags: ['Web App', 'Security'] },
    { name: 'E-learning Platform', description: 'Scalable course delivery with React', img: '/images/Elearning.jpg', tags: ['Web App', 'Education'] },
    { name: 'Inventory API', description: 'Node.js microservices for retail', img: '/images/iinventory.jpg', tags: ['API', 'Node.js'] }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🔝 Hero Section */}
      <section className="relative h-screen max-h-[800px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-indigo-700/90 z-10"></div>
        
        {/* Carousel */}
        <div className="absolute inset-0 flex transition-transform duration-1000 ease-in-out" 
             style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
          {images.map((img, index) => (
            <div key={index} className="w-full h-full flex-shrink-0">
              <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            We Engineer <span className="text-blue-200">MERN Solutions</span> for the Future
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl">
            Software Development + IT Training <span className="bg-white/20 px-2 py-1 rounded-md">Coming Soon</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              Get Started <FaArrowRight />
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
              Explore Training <FaArrowRight />
            </button>
          </div>
        </div>
        
        {/* Carousel controls */}
        <button 
          onClick={() => setCurrentSlide(prev => (prev === 0 ? images.length - 1 : prev - 1))}
          className="absolute left-4 top-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full text-white transition-all"
        >
          <FaArrowLeft />
        </button>
        <button 
          onClick={() => setCurrentSlide(prev => (prev === images.length - 1 ? 0 : prev + 1))}
          className="absolute right-4 top-1/2 z-20 bg-white/30 hover:bg-white/50 p-3 rounded-full text-white transition-all"
        >
          <FaArrowRight />
        </button>
        
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white w-6' : 'bg-white/50'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 💻 Our Services */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Our <span className="text-blue-600">MERN</span> Expertise
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-gray-600">{service.description}</p>
              <div className="mt-4 h-1 w-0 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </section>

      {/* 📢 IT Training */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
            IT Training <span className="text-blue-600">— Launching Soon</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Master MERN stack with hands-on real-world training including security modules
          </p>
          
          <div className="relative rounded-xl overflow-hidden shadow-lg max-w-2xl mx-auto mb-8">
            <img 
              src="/images/Mern.jpg" 
              alt="IT Training Coming Soon" 
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-8">
              <span className="text-white text-2xl font-bold bg-blue-600/90 px-6 py-2 rounded-full animate-pulse">
                Coming Soon
              </span>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold text-blue-600">React Bootcamp</h4>
              <p className="text-sm text-gray-600">4-week intensive</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold text-blue-600">Node.js Mastery</h4>
              <p className="text-sm text-gray-600">Advanced backend</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h4 className="font-semibold text-blue-600">MongoDB + Security</h4>
              <p className="text-sm text-gray-600">Data protection</p>
            </div>
          </div>
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto">
            Stay Updated <FaArrowRight />
          </button>
        </div>
      </section>

      {/* 🏆 Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-white">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Why <span className="text-blue-600">Choose Us</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-50 p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-blue-500 text-center"
            >
              {feature.icon}
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 🎥 Video Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/2">
            <div className="relative rounded-xl overflow-hidden shadow-xl aspect-video">
              <img src="/images/tech1.jpg" alt="Video thumbnail" className="w-full h-full object-cover" />
              <button className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-all">
                <div className="bg-blue-600 hover:bg-blue-700 rounded-full p-4 text-white">
                  <FaPlay className="text-2xl" />
                </div>
              </button>
            </div>
          </div>
          <div className="lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
              Meet Our <span className="text-blue-600">Team</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              See how we build secure, scalable MERN applications from concept to deployment.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Behind-the-scenes development process</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Security testing methodology</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2 mt-1">✓</span>
                <span className="text-gray-700">Client success stories</span>
              </li>
            </ul>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Watch More Videos
            </button>
          </div>
        </div>
      </section>

      {/* 📊 Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Our <span className="text-blue-200">Impact</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{stats.projects}+</div>
            <div className="text-xl">Projects Delivered</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{stats.experience}+</div>
            <div className="text-xl">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{stats.students}+</div>
            <div className="text-xl">Students Mentored</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">{stats.satisfaction}%</div>
            <div className="text-xl">Client Satisfaction</div>
          </div>
        </div>
      </section>

      {/* 📰 Blog Preview */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Latest <span className="text-blue-600">Insights</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all">
              <img src={post.img} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <a href="#" className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2">
                  Read More <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            View All Articles
          </button>
        </div>
      </section>

      {/* 🧑‍💻 About Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
            Our <span className="text-blue-600">Story</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Founded in 2015, WakeUpIT Technologies started as a small team of full-stack developers passionate about building secure, scalable web applications. Today, we've grown into a premier MERN stack development and training company, helping businesses and aspiring developers succeed in the digital world.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
            Read About Our Journey
          </button>
        </div>
      </section>

      {/* 👨‍🏫 Meet the Team */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          Our <span className="text-blue-600">MERN Experts</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden text-center hover:shadow-lg transition-all">
              <img src={member.img} alt={member.name} className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-blue-600 mb-2">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 🧩 Featured Projects */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Our <span className="text-blue-400">Work</span>
          </h2>
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-md shadow-sm">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-l-lg">All</button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600">Web App</button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600">API</button>
              <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-r-lg">Security</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-gray-700 rounded-xl overflow-hidden hover:shadow-xl transition-all">
                <img src={project.img} alt={project.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="bg-gray-600 text-white text-xs px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              View Full Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* 💬 Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
          What Our <span className="text-blue-600">Clients Say</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all">
              <div className="flex items-center mb-4">
                <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.company}</p>
                </div>
              </div>
              <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              <div className="flex mt-4 text-yellow-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 📞 Final CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Let's Build Something <span className="text-blue-200">Amazing</span> Together
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Whether you need a custom web application or want to train your team, we're ready to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Contact Us
            </button>
            <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
              Get a Free Quote
            </button>
          </div>
        </div>
      </section>

      {/* 📍 Footer */}
      <Footer />
    </div>
  );
};

export default Home;
















// import { useState, useEffect } from 'react';

// const Home = () => {
//   // Carousel state
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const images = [
//     // '/images/code-screen.jpg',
//     // '/images/dev-team.jpg',
//     // '/images/cyber-security.jpg',
//      '/images/tech1.jpg',
//     '/images/tech2.jpg',
//     '/images/tech3.jpg',
//   ];

//   // Auto-rotate carousel
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//     }, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Services data - Updated with cybersecurity
//   const services = [
//     {
//       name: 'MongoDB',
//       description: 'Secure NoSQL database solutions with encryption',
//       icon: '📊',
//     },
//     {
//       name: 'Express.js',
//       description: 'Robust backend APIs with security middleware',
//       icon: '🚀',
//     },
//     {
//       name: 'React.js',
//       description: 'Secure frontend applications with XSS protection',
//       icon: '⚛️',
//     },
//    {
//   name: 'Node.js',
//   description: 'JavaScript runtime built on Chrome\'s V8 engine for building fast, scalable server-side applications.',
//   icon: '🟢'
// },
//     {
//       name: 'Web Security',
//       description: 'Penetration testing & vulnerability assessments',
//       icon: '🔒',
//     },
//   ];

//   // Features data - Updated with security focus
//   const features = [
//     {
//       title: 'Security-First Approach',
//       description: 'Built with OWASP standards from day one',
//       icon: '🛡️',
//     },
//     {
//       title: 'Real-World Projects',
//       description: 'Practical experience with security best practices',
//       icon: '🏗️',
//     },
//     {
//       title: 'Bug-Free Guarantee',
//       description: 'Rigorous testing to eliminate vulnerabilities',
//       icon: '✅',
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="relative h-screen max-h-[800px] overflow-hidden">
//         {/* Gradient overlay */}
//         <div className="absolute inset-0 bg-gradient-to-r  to-indigo-700/90 z-10"></div>
        
//         {/* Carousel */}
//         <div className="absolute inset-0 flex transition-transform duration-1000 ease-in-out" 
//              style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
//           {images.map((img, index) => (
//             <div key={index} className="w-full h-full flex-shrink-0">
//               <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-cover" />
//             </div>
//           ))}
//         </div>
        
//         {/* Hero content */}
//         <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 sm:px-6 lg:px-8">
//           <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
//             Secure MERN Stack Solutions
//           </h1>
//           <p className="text-xl sm:text-2xl text-blue-100 mb-8 max-w-3xl">
//             Software Development & IT Training <span className="bg-white/20 px-2 py-1 rounded-md">Coming Soon</span>
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4">
//             <button className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
//               Get Started
//             </button>
//             <button className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-6 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
//               View Services
//             </button>
//           </div>
//         </div>
        
//         {/* Carousel controls */}
//         <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
//           {images.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all ${currentSlide === index ? 'bg-white w-6' : 'bg-white/50'}`}
//               aria-label={`Go to slide ${index + 1}`}
//             />
//           ))}
//         </div>
//       </section>

//       {/* Services Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Our Expertise
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {services.map((service, index) => (
//             <div 
//               key={index}
//               className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl border border-gray-100 hover:border-blue-200 transition-all duration-300 group"
//             >
//               <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
//                 {service.icon}
//               </div>
//               <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>
//               <p className="text-gray-600">{service.description}</p>
//               <div className="mt-4 h-1 w-0 bg-blue-500 group-hover:w-full transition-all duration-500"></div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* IT Training Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
//             IT Training Programs <span className="text-blue-600">— Coming Soon</span>
//           </h2>
//           <p className="text-xl text-gray-600 mb-8">
//             We're launching hands-on MERN training with web security modules soon. Stay tuned!
//           </p>
//           <div className="relative rounded-xl overflow-hidden shadow-lg max-w-2xl mx-auto mb-8">
//             <img 
//               src="/images/tech3.jpg" 
//               alt="Security Training Coming Soon" 
//               className="w-full h-auto object-cover"
//             />
//             <div className="absolute inset-0 bg-blue-600/20 flex items-center justify-center">
//               <span className="text-white text-2xl font-bold bg-black/40 px-4 py-2 rounded-lg">Security Modules Included</span>
//             </div>
//           </div>
//           <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
//             Notify Me
//           </button>
//         </div>
//       </section>

//       {/* Why Choose Us Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
//         <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
//           Why Choose Us
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <div 
//               key={index}
//               className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border-t-4 border-blue-500"
//             >
//               <div className="text-5xl mb-6 text-blue-600">{feature.icon}</div>
//               <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
//               <p className="text-gray-600">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Security Assurance Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-800 text-white">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex flex-col md:flex-row items-center gap-8">
//             <div className="md:w-1/2">
//               <h2 className="text-3xl sm:text-4xl font-bold mb-6">
//                 Secure By Design
//               </h2>
//               <p className="text-lg text-gray-300 mb-6">
//                 Every application we build undergoes rigorous security testing to eliminate vulnerabilities and protect against modern threats.
//               </p>
//               <ul className="space-y-3">
//                 <li className="flex items-start">
//                   <span className="text-green-400 mr-2">✓</span>
//                   <span>Regular penetration testing</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-400 mr-2">✓</span>
//                   <span>OWASP Top 10 compliance</span>
//                 </li>
//                 <li className="flex items-start">
//                   <span className="text-green-400 mr-2">✓</span>
//                   <span>Secure coding practices</span>
//                 </li>
//               </ul>
//             </div>
//             <div className="md:w-1/2">
//               <img 
//                 src="/images/tech2.jpg" 
//                 // alt="Web Security" 
//                    alt="Web Security" 
//                 className="w-full h-auto rounded-lg shadow-xl"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div className="md:col-span-2">
//             <h3 className="text-2xl font-bold mb-4">WakeUpIT Technologies</h3>
//             <p className="text-gray-400">
//               Building secure, robust MERN stack applications with a focus on web security and performance.
//             </p>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Services</h4>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Web Development</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Security Audits</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">API Development</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white transition">Training</a></li>
//             </ul>
//           </div>
//           <div>
//             <h4 className="text-lg font-semibold mb-4">Contact</h4>
//             <ul className="space-y-2">
//               <li className="text-gray-400">info@securedev.example</li>
//               <li className="text-gray-400">9762726211</li>
//               <li className="text-gray-400">11 Security Ave, Gaighat City</li>
//             </ul>
//           </div>
//         </div>
//         <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-800 text-center text-gray-500">
//           <p>© {new Date().getFullYear()} WakeUpIT Technologies. All rights reserved. Building secure software for a safer web.</p>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default Home;