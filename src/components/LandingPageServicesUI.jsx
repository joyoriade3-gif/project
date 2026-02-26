import React from 'react';
import lessBack from "../assets/middle.png";

const LandingPageServicesUI = () => {
  const services = [
    {
      title: "Web Development:",
      desc: "Our web development service involves the creation and customization of web-based applications, websites, and e-commerce platforms. We develop solutions that meet your business needs while delivering an optimal user experience.",
      className: "md:col-span-7 bg-blue-900/40 text-white",
      bgImage: "https://static.vecteezy.com/system/resources/thumbnails/070/678/158/small/concept-of-web-development-with-connecting-icons-and-hand-touching-screen-on-dark-background-photo.jpeg"
    },
    {
      title: "Web Design:",
      desc: "Our web design service focuses on creating visually appealing and user-friendly interfaces for websites and web-based applications. We prioritize the user experience and ensure that the design elements align with your brand's identity and values.",
      className: "md:col-span-5 bg-purple-400/50 text-white",
      bgImage: "https://www.shutterstock.com/image-photo/uxui-development-along-web-design-260nw-2607129503.jpg"
    },
    {
      title: "Mobile App Development:",
      desc: "Our mobile app development service includes the creation of native mobile applications for iOS and Android platforms. Our team will work with you to build an app that meets your business objectives while providing a seamless user experience.",
      className: "md:col-span-5 bg-white/60 text-slate-800",
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=500"
    },
    {
      title: "Mobile App Design:",
      desc: "Our mobile app design service focuses on creating visually appealing and user-friendly interfaces for mobile applications. Our team places emphasis on delivering user-centric design that reflects your brand identity and values to enhance user experience.",
      className: "md:col-span-7 bg-green-50/60 text-slate-800",
      bgImage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3kk8pfaxcfCiHYKtzzyi45Wfon2SYDI0dPw&s"
    },
    {
      title: "Database Development:",
      desc: "Our database development service includes the design, development, and management of custom databases that meet your business needs. Creating efficient and scalable database architectures that can handle large volumes of data while maintaining optimal performance.",
      className: "md:col-span-12 bg-sky-500/40 text-white",
      bgImage: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=1000"
    },
    {
      title: "Support and Maintenance:",
      desc: "Our support and maintenance service includes ongoing technical support and maintenance for your website or mobile app. We offer timely updates, security checks, and bug fixes to ensure that your product is always running smoothly.",
      className: "md:col-span-7 bg-purple-500/50 text-white",
      bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=500"
    },
    {
      title: "API:",
      desc: "Our API integration service encompasses a broad range of integration capabilities, including payment gateways, geolocation data and maps, and cloud services.",
      className: "md:col-span-5 bg-white/70 text-slate-800",
      bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=500"
    }
  ];


  const offerings = [
    {
      title: "Business digitalization:",
      desc: "Our API integration service encompasses a broad range of integration capabilities, including payment gateways, geolocation data and maps, and cloud services.",
      position: "top-left"
    },
    {
      title: "Engineering & Planning:",
      desc: "Engineering services offer comprehensive solutions to assist your business in developing products or services that cater to the specific requirements of your target audience while remaining competitive in the market.",
      position: "top-right"
    },
    {
      title: "Consulting",
      desc: "Our team can help your business optimise its technology investments and gain a competitive edge in your market. Providing a comprehensive approach to IT, from assessing your current infrastructure to providing ongoing support and continuous improvement recommendations.",
      position: "bottom-left"
    },
    {
      title: "Outsourcing:",
      desc: "Our company specialises in providing top-notch outsourcing services aimed at optimising your business operations for maximum efficiency and profitability. By delegating non-core activities.",
      position: "bottom-right"
    }
  ];

  return (
    <div className="min-h-screen w-full -mt-6 pb-25 bg-[#cbdcf7] bg-linear-to-br from-[#d1dffb] via-[#e2e8f0] to-[#e9d5ff] py-8 px-4 font-sans relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-10 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-50" />
      <div className="absolute top-1/4 right-10 w-6 h-6 bg-purple-400 rounded-full opacity-40" />
      <div className="absolute bottom-1/4 left-5 w-8 h-8 bg-blue-300 rounded-full opacity-30" />

      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#1f2b6c] mt-3 mb-15">Services:</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`relative overflow-hidden rounded-3xl p-8 shadow-sm backdrop-blur-md transition-transform hover:scale-[1.01] ${service.className} min-h-60 flex flex-col justify-center group`}
            >
          {/* 1. Background Image Layer */}
          <div 
            className="absolute inset-0 opacity-40 z-300 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
            style={{ backgroundImage: `url(${service.bgImage})` }}
          />

          {/* 2. NEW: Dark Overlay Layer */}
          {/* We use bg-black/50 (50% opacity) to ensure white text is perfectly readable */}
          <div className="absolute inset-0 bg-black/80  z-5 transition-opacity group-hover:bg-black/60" />
          
          {/* 3. Content Layer */}
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4 text-white drop-shadow-md">
              {service.title}
            </h3>
            <p className="text-sm leading-relaxed text-white font-medium drop-shadow-sm">
              {service.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
      </div>




      <div>
      {/* Background Orbs to match the screenshot */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-white opacity-60 blur-3xl" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-white opacity-60 blur-3xl" />
      <div className="absolute top-20 left-1/4 w-3 h-3 bg-blue-400 rounded-full opacity-40" />
      <div className="absolute top-10 right-10 w-8 h-8 bg-indigo-300 rounded-full opacity-50" />
      <div className="absolute bottom-10 left-10 w-6 h-6 bg-indigo-400 rounded-full opacity-40" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-8 pt-12 md:pt-16 pb-20">
        <h2 className="text-3xl font-bold text-[#1e293b] mb-12 md:mb-4">We offer:</h2>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-x-32 gap-y-16 md:gap-y-48 items-center">
          
          {/* Central Illustration Placeholder */}
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 z-0">
            <div className="w-full h-full bg-white/40 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/50">
               {/* Replace with your specific SVG/Image */}
               <img 
                src={lessBack} 
                alt="collaboration" 
                className="w-64 h-64 object-contain"
               />
            </div>
          </div>

          {/* Mapping the text blocks */}
          {offerings.map((item, idx) => (
            <div 
              key={idx} 
              className={`max-w-md ${idx % 2 === 1 ? 'md:text-left md:ml-auto' : 'md:text-left'}`}
            >
              <h3 className="text-[#3b82f6] font-bold text-xl mb-4">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 font-medium">
                {item.desc}
              </p>
            </div>
          ))}
          
          {/* Mobile Illustration (visible only on small screens) */}
          <div className="md:hidden flex justify-center order-first mb-8">
             <div className="w-48 h-48 bg-white/50 rounded-full p-4">
                <img src={lessBack} alt="collaboration" />
             </div>
          </div>

        </div>
      </div>
    </div>
    </div>
  );
};

export default LandingPageServicesUI;