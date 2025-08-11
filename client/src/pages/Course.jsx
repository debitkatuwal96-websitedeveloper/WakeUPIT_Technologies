import { FaStar, FaClock, FaUserGraduate, FaLaptopCode, FaCertificate } from 'react-icons/fa';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

const Course = () => {
  const courses = [
    {
      id: 1,
      title: "MERN Stack Mastery",
      description: "Complete full-stack development course covering MongoDB, Express, React, and Node.js",
      duration: "12 weeks",
      students: "450+",
      rating: 4.9,
      level: "Intermediate",
      image: "/images/MernStack.png",
      features: [
        "Build 5 real-world projects",
        "Authentication & Authorization",
        "RESTful API development",
        "State management with Redux",
        "Deployment to production"
      ]
    },
    {
      id: 2,
      title: "React.js Fundamentals",
      description: "Master React.js from the ground up with modern hooks and context API",
      duration: "6 weeks",
      students: "320+",
      rating: 4.8,
      level: "Beginner",
      image: "/images/React.jpg",
      features: [
        "Component-based architecture",
        "Hooks and Context API",
        "Performance optimization",
        "Testing with Jest",
        "Building reusable UI libraries"
      ]
    },
    {
      id: 3,
      title: "Node.js Backend Development",
      description: "Build scalable server-side applications with Node.js and Express",
      duration: "8 weeks",
      students: "280+",
      rating: 4.7,
      level: "Intermediate",
      image: "/images/node.jpg",
      features: [
        "RESTful API design",
        "Authentication with JWT",
        "Database integration",
        "Error handling",
        "Security best practices"
      ]
    },
    {
      id: 4,
      title: "MongoDB for Developers",
      description: "Learn to design and optimize NoSQL databases with MongoDB",
      duration: "4 weeks",
      students: "190+",
      rating: 4.6,
      level: "Beginner",
      image: "/images/mongolll.jpg",
      features: [
        "Schema design",
        "Indexing and performance",
        "Aggregation framework",
        "Transactions",
        "Atlas cloud deployment"
      ]
    },
    {
      id: 5,
      title: "Advanced React Patterns",
      description: "Take your React skills to the next level with advanced patterns",
      duration: "6 weeks",
      students: "210+",
      rating: 4.9,
      level: "Advanced",
      image: "/images/reactpatterns.jpg",
      features: [
        "Compound components",
        "Render props",
        "Higher-order components",
        "State machines",
        "Performance profiling"
      ]
    },
    {
      id: 6,
      title: "Full-Stack Security",
      description: "Learn to secure your MERN applications from common vulnerabilities",
      duration: "5 weeks",
      students: "175+",
      rating: 4.8,
      level: "Intermediate",
      image: "/images/full.jpg",
      features: [
        "OWASP Top 10",
        "Authentication security",
        "Data validation",
        "CORS and CSRF protection",
        "Security headers"
      ]
    }
  ];

  const categories = [
    { name: "All", count: courses.length },
    { name: "Beginner", count: courses.filter(c => c.level === "Beginner").length },
    { name: "Intermediate", count: courses.filter(c => c.level === "Intermediate").length },
    { name: "Advanced", count: courses.filter(c => c.level === "Advanced").length },
    { name: "New Releases", count: 2 }
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === "All" || course.level === activeCategory || 
                          (activeCategory === "New Releases" && course.id >= 5);
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
   
    <>
    <div className="min-h-screen bg-gray-50 mt-23">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            MERN Stack <span className="text-blue-200">Courses</span>
          </h1>
          <p className="text-xl sm:text-2xl max-w-3xl mx-auto">
            Master full-stack development with our comprehensive training programs
          </p>
        </div>
      </section>

      {/* Courses Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filters and Search */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
            <div className="w-full md:w-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="w-full md:w-64 pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg
                  className="absolute right-3 top-3 h-5 w-5 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`px-4 py-2 rounded-full transition ${activeCategory === category.name ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
                >
                  {category.name} <span className="text-xs opacity-80 ml-1">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      course.level === "Beginner" ? "bg-green-100 text-green-800" :
                      course.level === "Intermediate" ? "bg-blue-100 text-blue-800" :
                      "bg-purple-100 text-purple-800"
                    }`}>
                      {course.level}
                    </span>
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span className="font-medium">{course.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center">
                      <FaClock className="mr-2" /> {course.duration}
                    </span>
                    <span className="flex items-center">
                      <FaUserGraduate className="mr-2" /> {course.students} students
                    </span>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {course.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-5 w-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 transform hover:scale-105">
                      Enroll Now
                    </button>
                    {/* <Link to={`/courses/${course.id}`} className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                      View Details
                    </Link> */}

                    <Link className="text-blue-600 hover:text-blue-800 font-medium text-sm"> View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-8 text-center">
            <h3 className="text-xl font-medium text-gray-700 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
            <button 
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Learn With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaLaptopCode className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Hands-on Projects</h3>
              <p className="text-gray-600">
                Build real-world applications that you can add to your portfolio
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaUserGraduate className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Instructors</h3>
              <p className="text-gray-600">
                Learn from industry professionals with years of experience
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md text-center">
              <FaCertificate className="text-4xl text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Certification</h3>
              <p className="text-gray-600">
                Earn verifiable certificates upon course completion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of students who've accelerated their careers with our MERN stack courses.
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            Browse All Courses
          </button>
        </div>
      </section>
    </div>

    {/* Footer */}
    <Footer />
   </>
  );
};

export default Course;