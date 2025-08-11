import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/images/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  // Close dropdowns when clicking outside or navigating
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu when navigating
  useEffect(() => {
    setIsMenuOpen(false);
    setIsMoreOpen(false);
  }, [location]);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const moreItems = [
    { name: "Careers", href: "/careers" },
    { name: "Blog", href: "/blog" },
    { name: "About Us", href: "/about" },
       { name: "Course", href: "/course" },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/90 backdrop-blur-sm shadow-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12 m-2">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img 
              // src={logo} 
              src="/images/Logo.png"
              alt="Logo" 
              className="h-8 w-auto transition-transform duration-300 group-hover:scale-105 drop-shadow-sm" 
            />
            <span className="text-gray-900 text-xl font-bold tracking-tight drop-shadow-sm">
              WakeUp<span className="text-blue-500">IT</span>
              <span className="block text-xs text-gray-500 font-normal mt-0">Technologies</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative px-1 py-2 text-sm font-medium transition-all duration-300
                  ${location.pathname === item.href ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
              >
                {item.name}
                {location.pathname === item.href && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full transition-all duration-300 shadow-[0_1px_2px_rgba(59,130,246,0.5)]"></span>
                )}
              </Link>
            ))}

            {/* More Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`flex items-center px-1 py-2 text-sm font-medium transition-all duration-300
                  ${isMoreOpen ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
              >
                More
                <svg
                  className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                    isMoreOpen ? "rotate-180 text-blue-600" : "text-gray-500"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isMoreOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-10 border border-gray-100 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.1)]">
                  {moreItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-150"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex space-x-3 ml-6">
              <Link
                to="/login"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 
                  text-blue-600 hover:bg-blue-50 border border-blue-100 hover:border-blue-200 shadow-sm"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 
                  bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md hover:shadow-lg hover:from-blue-600 hover:to-blue-700"
              >
                Signup
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none transition duration-300 shadow-sm"
              aria-label="Toggle menu"
            >
              <div className={`w-6 flex flex-col items-end space-y-1.5 transition-all duration-300 ${isMenuOpen ? 'transform rotate-180' : ''}`}>
                <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
                <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
                <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-4'}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen bg-white shadow-lg' : 'max-h-0'}`}>
        <div className="px-4 pt-3 pb-6 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200
                ${location.pathname === item.href ? 'bg-blue-50 text-blue-600 shadow-inner' : 'text-gray-700 hover:bg-gray-100 shadow-sm'}`}
            >
              {item.name}
            </Link>
          ))}

          {/* Mobile More Dropdown */}
          <div>
            <button
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-all duration-200
                ${isMoreOpen ? 'bg-blue-50 text-blue-600 shadow-inner' : 'text-gray-700 hover:bg-gray-100 shadow-sm'}`}
            >
              More
              <svg
                className={`ml-1 h-4 w-4 transition-transform duration-200 ${
                  isMoreOpen ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div className={`pl-4 overflow-hidden transition-all duration-300 ${isMoreOpen ? 'max-h-40' : 'max-h-0'}`}>
              {moreItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="block px-4 py-3 rounded-lg text-base text-gray-600 hover:bg-gray-100 transition duration-200 shadow-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-gray-200 mt-2 space-y-2">
            <Link
              to="/login"
              className="block w-full text-center px-4 py-3 rounded-lg text-base font-medium transition duration-200
                text-blue-600 hover:bg-blue-50 border border-blue-100 shadow-sm"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="block w-full text-center px-4 py-3 rounded-lg text-base font-medium transition duration-200
                bg-blue-600 text-white hover:bg-blue-700 shadow-md"
            >
              Signup
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

















// import { useState, useEffect, useRef } from "react";
// import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/ images/logo.png";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isMoreOpen, setIsMoreOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const dropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdowns when clicking outside or navigating
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsMoreOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   // Close mobile menu when navigating
//   useEffect(() => {
//     setIsMenuOpen(false);
//     setIsMoreOpen(false);
//   }, [location]);

//   // Navbar scroll effect
//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 10);
//     window.addEventListener('scroll', handleScroll, { passive: true });
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const navItems = [
//     { name: "Home", href: "/" },
//     { name: "Services", href: "/services" },
//     { name: "Projects", href: "/projects" },
//     { name: "Contact", href: "/contact" },
//   ];

//   const moreItems = [
//     { name: "Careers", href: "/careers" },
//     { name: "Blog", href: "/blog" },
//     { name: "About Us", href: "/about" },
//   ];

//   return (
//     <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-sm py-4'}`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-12">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-3 group">
//             <img 
//               src={logo} 
//               alt="Logo" 
//               className="h-8 w-auto transition-transform duration-300 group-hover:scale-105" 
//             />
//             <span className="text-gray-900 text-xl font-bold tracking-tight">
//               WakeUp<span className="text-blue-500">IT</span>
//               <span className="block text-xs text-gray-500 font-normal mt-0">Technologies</span>
//             </span>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.href}
//                 className={`relative px-1 py-2 text-sm font-medium transition-all duration-300
//                   ${location.pathname === item.href ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
//               >
//                 {item.name}
//                 {location.pathname === item.href && (
//                   <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full transition-all duration-300"></span>
//                 )}
//               </Link>
//             ))}

//             {/* More Dropdown */}
//             <div className="relative" ref={dropdownRef}>
//               <button
//                 onClick={() => setIsMoreOpen(!isMoreOpen)}
//                 className={`flex items-center px-1 py-2 text-sm font-medium transition-all duration-300
//                   ${isMoreOpen ? 'text-blue-600' : 'text-gray-700 hover:text-blue-500'}`}
//               >
//                 More
//                 <svg
//                   className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                     isMoreOpen ? "rotate-180 text-blue-600" : "text-gray-500"
//                   }`}
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>

//               {isMoreOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-10 border border-gray-100">
//                   {moreItems.map((item) => (
//                     <Link
//                       key={item.name}
//                       to={item.href}
//                       className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-150"
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="flex space-x-3 ml-6">
//               <Link
//                 to="/login"
//                 className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 
//                   text-blue-600 hover:bg-blue-50 border border-blue-100 hover:border-blue-200"
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 
//                   bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-sm hover:shadow-md hover:from-blue-600 hover:to-blue-700"
//               >
//                 Signup
//               </Link>
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none transition duration-300"
//               aria-label="Toggle menu"
//             >
//               <div className={`w-6 flex flex-col items-end space-y-1.5 transition-all duration-300 ${isMenuOpen ? 'transform rotate-180' : ''}`}>
//                 <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
//                 <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
//                 <span className={`block h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-4'}`}></span>
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen bg-white shadow-inner' : 'max-h-0'}`}>
//         <div className="px-4 pt-3 pb-6 space-y-2">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200
//                 ${location.pathname === item.href ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
//             >
//               {item.name}
//             </Link>
//           ))}

//           {/* Mobile More Dropdown */}
//           <div>
//             <button
//               onClick={() => setIsMoreOpen(!isMoreOpen)}
//               className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-all duration-200
//                 ${isMoreOpen ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'}`}
//             >
//               More
//               <svg
//                 className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                   isMoreOpen ? "rotate-180" : ""
//                 }`}
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </button>

//             <div className={`pl-4 overflow-hidden transition-all duration-300 ${isMoreOpen ? 'max-h-40' : 'max-h-0'}`}>
//               {moreItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.href}
//                   className="block px-4 py-3 rounded-lg text-base text-gray-600 hover:bg-gray-100 transition duration-200"
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <div className="pt-3 border-t border-gray-200 mt-2 space-y-2">
//             <Link
//               to="/login"
//               className="block w-full text-center px-4 py-3 rounded-lg text-base font-medium transition duration-200
//                 text-blue-600 hover:bg-blue-50 border border-blue-100"
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               className="block w-full text-center px-4 py-3 rounded-lg text-base font-medium transition duration-200
//                 bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
//             >
//               Signup
//             </Link>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;





// import { useState } from "react";
// import { Link } from "react-router-dom";
// import logo from "../assets/ images/logo.png";


// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isMoreOpen, setIsMoreOpen] = useState(false);

//   const navItems = [
//     { name: "Home", href: "/" },
//     { name: "Service", href: "/services" },
//     { name: "Project", href: "/projects" },
//     { name: "Contract", href: "/contact" },
//   ];

//   const moreItems = [
//     { name: "Careers", href: "/careers" },
//     { name: "Blog", href: "/blog" },
//     { name: "Contact", href: "/contact" },
//   ];

//   return (
//     <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
// <div className="flex items-center space-x-2">
//   <img src={logo} alt="Logo" className="h-8 w-auto" />
//   <span className="text-white text-2xl font-bold tracking-tight mt-4">
//     WakeUp<span className="text-blue-200">IT   <sup><h5 className="pt-1 text-sm pl-10 text-cyan-100">Technologies </h5></sup></span>
    
//   </span>
// </div>


//           {/* Desktop Menu */}
//           <div className="hidden md:flex ml-10 items-center space-x-4">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.href}
//                 className="text-white hover:bg-blue-700 hover:bg-opacity-50 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
//               >
//                 {item.name}
//               </Link>
//             ))}

//             {/* More Dropdown */}
//             <div className="relative">
//               <button
//                 onClick={() => setIsMoreOpen(!isMoreOpen)}
//                 className="text-white hover:bg-blue-700 hover:bg-opacity-50 px-3 py-2 rounded-md text-sm font-medium flex items-center transition duration-300"
//               >
//                 More
//                 <svg
//                   className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                     isMoreOpen ? "rotate-180" : ""
//                   }`}
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>

//               {isMoreOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10">
//                   {moreItems.map((item) => (
//                     <Link
//                       key={item.name}
//                       to={item.href}
//                       className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-150"
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="flex space-x-2 ml-4">
//               <Link
//                 to="/login"
//                 className="text-white hover:bg-blue-700 hover:bg-opacity-50 px-3 py-2 rounded-md text-sm font-medium transition duration-300"
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="bg-white text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-sm font-medium transition duration-300 shadow-sm"
//               >
//                 Signup
//               </Link>
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-700 focus:outline-none transition duration-300"
//             >
//               <svg
//                 className={`h-6 w-6 ${isMenuOpen ? "hidden" : "block"}`}
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//               <svg
//                 className={`h-6 w-6 ${isMenuOpen ? "block" : "hidden"}`}
//                 xmlns="http://www.w3.org/2000/svg"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//               </svg>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-blue-700">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.href}
//                 className="text-white hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
//               >
//                 {item.name}
//               </Link>
//             ))}

//             {/* Mobile More Dropdown */}
//             <div>
//               <button
//                 onClick={() => setIsMoreOpen(!isMoreOpen)}
//                 className="w-full text-left text-white hover:bg-blue-600 px-3 py-2 rounded-md text-base font-medium flex items-center justify-between transition duration-300"
//               >
//                 More
//                 <svg
//                   className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                     isMoreOpen ? "rotate-180" : ""
//                   }`}
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>

//               {isMoreOpen && (
//                 <div className="pl-4">
//                   {moreItems.map((item) => (
//                     <Link
//                       key={item.name}
//                       to={item.href}
//                       className="text-blue-100 hover:bg-blue-600 block px-3 py-2 rounded-md text-base font-medium transition duration-300"
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="pt-2 border-t border-blue-500">
//               <Link
//                 to="/login"
//                 className="block w-full text-center text-white hover:bg-blue-600 px-3 py-2 rounded-md text-base font-medium transition duration-300 mb-2"
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="block w-full text-center bg-white text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium transition duration-300"
//               >
//                 Signup
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;




// import { useState, useEffect, useRef } from "react";
// import { Link, useLocation } from "react-router-dom";
// import logo from "../assets/ images/logo.png";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [isMoreOpen, setIsMoreOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);
//   const dropdownRef = useRef(null);
//   const location = useLocation();

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//         setIsMoreOpen(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   // Navbar scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       const isScrolled = window.scrollY > 10;
//       if (isScrolled !== scrolled) {
//         setScrolled(isScrolled);
//       }
//     };
//     document.addEventListener('scroll', handleScroll, { passive: true });
//     return () => {
//       document.removeEventListener('scroll', handleScroll);
//     };
//   }, [scrolled]);

//   const navItems = [
//     { name: "Home", href: "/" },
//     { name: "Service", href: "/services" },
//     { name: "Project", href: "/projects" },
//     { name: "Contract", href: "/contact" },
//   ];

//   const moreItems = [
//     { name: "Careers", href: "/careers" },
//     { name: "Blog", href: "/blog" },
//     { name: "Contact", href: "/contact" },
//   ];

//   return (
//     <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-gradient-to-r from-blue-700 to-purple-700 shadow-xl py-0' : 'bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg py-2'}`}>
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <div className="flex items-center space-x-2">
//             <img src={logo} alt="Logo" className="h-8 w-auto transition-transform duration-300 hover:scale-105" />
//             <span className="text-white text-2xl font-bold tracking-tight">
//               WakeUp<span className="text-blue-200">IT</span>
//               <sup className="block text-xs text-cyan-100 font-normal mt-0 ml-12 -translate-y-3">Technologies</sup>
//             </span>
//           </div>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex ml-10 items-center space-x-1">
//             {navItems.map((item) => (
//               <Link
//                 key={item.name}
//                 to={item.href}
//                 className={`relative px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 group
//                   ${location.pathname === item.href ? 'text-white' : 'text-blue-100 hover:text-white'}`}
//               >
//                 {item.name}
//                 <span className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 bg-white rounded-full 
//                   transition-all duration-300 ${location.pathname === item.href ? 'w-4/5' : 'w-0 group-hover:w-4/5'}`}></span>
//               </Link>
//             ))}

//             {/* More Dropdown */}
//             <div className="relative" ref={dropdownRef}>
//               <button
//                 onClick={() => setIsMoreOpen(!isMoreOpen)}
//                 className="flex items-center px-4 py-2 text-blue-100 hover:text-white rounded-md text-sm font-medium transition-all duration-300"
//               >
//                 More
//                 <svg
//                   className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                     isMoreOpen ? "rotate-180" : ""
//                   }`}
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   stroke="currentColor"
//                 >
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//                 </svg>
//               </button>

//               {isMoreOpen && (
//                 <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl py-1 z-10 origin-top-right transition-all duration-200 scale-95 opacity-0 animate-dropdown">
//                   {moreItems.map((item) => (
//                     <Link
//                       key={item.name}
//                       to={item.href}
//                       className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition duration-150"
//                       onClick={() => setIsMoreOpen(false)}
//                     >
//                       {item.name}
//                     </Link>
//                   ))}
//                 </div>
//               )}
//             </div>

//             <div className="flex space-x-2 ml-4">
//               <Link
//                 to="/login"
//                 className="px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 
//                   bg-transparent text-white hover:bg-white hover:bg-opacity-20 border border-white border-opacity-30 hover:border-opacity-50"
//               >
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 
//                   bg-white text-blue-600 hover:bg-blue-50 shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
//               >
//                 Signup
//               </Link>
//             </div>
//           </div>

//           {/* Mobile menu button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//               className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white hover:bg-opacity-10 focus:outline-none transition duration-300"
//               aria-label="Toggle menu"
//             >
//               <div className={`w-6 flex flex-col items-end space-y-1.5 transition-all duration-300 ${isMenuOpen ? 'transform rotate-180' : ''}`}>
//                 <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`}></span>
//                 <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'w-5'}`}></span>
//                 <span className={`block h-0.5 bg-white rounded-full transition-all duration-300 ${isMenuOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-4'}`}></span>
//               </div>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-screen bg-blue-700' : 'max-h-0'}`}>
//         <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
//           {navItems.map((item) => (
//             <Link
//               key={item.name}
//               to={item.href}
//               className={`block px-3 py-3 rounded-md text-base font-medium transition-all duration-300
//                 ${location.pathname === item.href ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-600 hover:text-white'}`}
//               onClick={() => setIsMenuOpen(false)}
//             >
//               {item.name}
//             </Link>
//           ))}

//           {/* Mobile More Dropdown */}
//           <div>
//             <button
//               onClick={() => setIsMoreOpen(!isMoreOpen)}
//               className={`w-full text-left px-3 py-3 rounded-md text-base font-medium flex items-center justify-between transition-all duration-300
//                 ${isMoreOpen ? 'bg-blue-600 text-white' : 'text-blue-100 hover:bg-blue-600 hover:text-white'}`}
//             >
//               More
//               <svg
//                 className={`ml-1 h-4 w-4 transition-transform duration-200 ${
//                   isMoreOpen ? "rotate-180" : ""
//                 }`}
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//               </svg>
//             </button>

//             <div className={`overflow-hidden transition-all duration-500 ${isMoreOpen ? 'max-h-40' : 'max-h-0'}`}>
//               {moreItems.map((item) => (
//                 <Link
//                   key={item.name}
//                   to={item.href}
//                   className="block pl-6 pr-3 py-2 text-blue-100 hover:bg-blue-600 hover:text-white rounded-md text-base font-medium transition duration-300"
//                   onClick={() => {
//                     setIsMoreOpen(false);
//                     setIsMenuOpen(false);
//                   }}
//                 >
//                   {item.name}
//                 </Link>
//               ))}
//             </div>
//           </div>

//           <div className="pt-2 border-t border-blue-500 mt-2">
//             <Link
//               to="/login"
//               className="block w-full text-center text-white hover:bg-blue-600 px-3 py-3 rounded-md text-base font-medium transition duration-300 mb-2"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Login
//             </Link>
//             <Link
//               to="/signup"
//               className="block w-full text-center bg-white text-blue-600 hover:bg-blue-50 px-3 py-3 rounded-md text-base font-medium transition duration-300"
//               onClick={() => setIsMenuOpen(false)}
//             >
//               Signup
//             </Link>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
