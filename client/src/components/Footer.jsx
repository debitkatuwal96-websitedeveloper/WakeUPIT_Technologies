import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">WakeUpIT Technologies</h3>
            <p className="text-gray-400 mb-4">
              Building secure, robust MERN stack applications with a focus on web security and performance.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition">Web Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Security Audits</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">API Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition">Training</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">info@wakeupit.example</li>
              <li className="text-gray-400">9762726211</li>
              <li className="text-gray-400">11 Security Ave, Gaighat City</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-800 text-center text-gray-500">
          <p>© {new Date().getFullYear()} WakeUpIT Technologies. All rights reserved. Building secure software for a safer web.</p>
        </div>
      </footer>
    </>
  )
}

export default Footer