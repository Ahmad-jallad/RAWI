import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-10">
      <div className="w-full flex flex-col lg:flex-row justify-between px-6 lg:px-12">
        {/* Left: About Section */}
        <div className="lg:w-7/12">
          <h3 className="text-lg font-semibold mb-2">About Raw Courses</h3>
          <p className="text-gray-300">
            Raw Courses provides a diverse range of online courses to help you achieve your learning goals.
            Our platform offers interactive content, expert instructors, and flexible learning options.
          </p>
        </div>

        {/* Right: Contact & Social */}
        <div className="flex flex-col sm:flex-row lg:w-5/12 gap-10 mt-8 lg:mt-0 justify-end">
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p>Email: support@rawcourses.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex gap-4 text-xl">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
