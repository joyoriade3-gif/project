import React from "react";

const LandingPageAboutUs = () => {
  return (
    <section className="relative bg-[#cfd6e6] overflow-hidden py-24">

      {/* Background Soft Circles */}
      <div className="absolute w-150 h-150 bg-white/30 rounded-full blur-3xl -top-40 -right-40" />
      <div className="absolute w-125 h-125 bg-white/20 rounded-full blur-3xl -bottom-40 -left-32" />
      <div className="absolute w-75 h-75 bg-white/20 rounded-full blur-3xl top-1/3 left-1/4" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">

        {/* Title */}
        <h2 className="text-center text-3xl md:text-4xl font-semibold text-[#1f2b6c] mb-20">
          About Us
        </h2>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Illustration */}
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvdXAlMjBvZiUyMHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="About Illustration"
              className="w-full max-w-md"
            />
          </div>

          {/* Text */}
          <div className="text-[#1f2b6c] space-y-8 text-[15px] md:text-base leading-relaxed max-w-xl">
            <p>
              We specialise in web development and can help bring your digital
              vision to life. Our team is well-equipped to create custom websites,
              mobile applications, and digital products from inception to
              deployment.
            </p>

            <p>
              However the expertise extends beyond coding to include UX/UI design,
              testing, and optimization to ensure that your product is
              user-friendly and fully functional. Trust us to transform your
              ideas into a successful online presence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingPageAboutUs;