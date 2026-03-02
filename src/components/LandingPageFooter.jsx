import React from 'react';
import { Send, MessageCircle, Mail } from 'lucide-react';
import { BsWhatsapp } from 'react-icons/bs';

const LandingPageFooter = () => {
  return (
    <footer className="w-full bg-[#9da8e3] py-12 -mb-6 px-8 md:px-24 text-slate-800 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Logo Section */}
          <div className="h-10 w-25 overflow-hidden rounded">
            <img
              src="https://appclick.ng/portal/uploads/school_content/admin_logo/1692202493-89741823864dcf5fd4617b!appclick-academy-logo-best-tech-training-center-in-ibadan-lagos-nigeria%20(1).png"
              alt="Company Logo"
              className="h-full w-full object-cover object-left"
            />
          </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end text-sm md:text-base">
          
          {/* Column 1: Address */}
          <div className="space-y-1">
            <p className="font-medium">Lithuania, Vilnius, EDUARDO ANDRĖ</p>
            <p className="font-medium">G. 14-5, LT-02232</p>
            <p className="mt-4 opacity-80">&copy; {new Date().getFullYear()}</p>
          </div>

          {/* Column 2: Social Icons */}
          <div className="flex justify-start md:justify-center space-x-6">
            <a
              href="https://t.me/@joycaleb444"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition"
            >
              <Send size={18} />
            </a>
            <a
              href="https://wa.me/2349054456428"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-500 transition"
            >
              <BsWhatsapp size={18} />
            </a>
            <a
              href="mailto:joycaleb444@gmail.com"
              className="hover:text-purple-500 transition"
            >
              <Mail size={18} />
            </a>
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col md:items-end space-y-2">
            <div className="flex space-x-4">
              <span className="font-bold">Email:</span>
              <div className="flex flex-col">
                <a href="mailto:office@itpromotion.com.ua" className="hover:underline">
                  office@itpromotion.com.ua
                </a>
                <a href="mailto:demko@itpromotion.com.ua" className="hover:underline">
                  demko@itpromotion.com.ua
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default LandingPageFooter;