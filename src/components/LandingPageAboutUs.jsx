import React, { useEffect } from "react";
import { CheckCircle2, Rocket, Users } from "lucide-react"; 
import AOS from "aos";
import 'aos/dist/aos.css'; 

const LandingPageAboutUs = () => {

  useEffect(() => {
    AOS.init();
  }, [])
  return (
    <section data-aos="zoom-in" data-aos-duration="1000" className="relative bg-white py-20 lg:py-32 overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
           <div className="w-full lg:w-1/2">
            <div className="relative">
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-2xl border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80"
                  alt="Students collaborating"
                  className="w-full h-auto hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-10 -left-6 md:left-10 z-20 bg-[#1f2b6c] text-white p-6 rounded-xl shadow-xl max-w-60">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-blue-500/20 p-2 rounded-lg">
                    <Rocket className="text-blue-400" size={24} />
                  </div>
                  <p
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontWeight: 800,
                      fontSize: 14,
                      color: "#c8d4ff",
                      marginBottom: 6,
                      lineHeight: 1.3,
                    }}
                  >
                    Live Tracking
                  </p>
                  <p
                    style={{ fontSize: 12, color: "#4a5478", lineHeight: 1.6 }}
                  >
                    Real-time updates on student projects, from first line of
                    code to final deployment.
                  </p>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Content ── */}
            <div className="w-full lg:w-1/2 flex flex-col gap-8">
              {/* Label */}
              <div>
                <div className="section-label">
                  <div className="section-label-dot" />
                  About Our Platform
                </div>
              </div>

              {/* Headline */}
              <h2
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  margin: 0,
                }}
              >
                <span style={{ color: "#d0d6e8" }}>More Than a Course,</span>
                <br />
                <span
                  style={{
                    background: "linear-gradient(90deg, #5a8fff, #a78bff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  A Career Showcase.
                </span>
              </h2>

              {/* Body */}
              <p
                style={{
                  fontSize: 15,
                  color: "#4a5478",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                We realized the tech industry doesn't just hire resumes — they
                hire{" "}
                <span style={{ color: "#8090c0", fontWeight: 500 }}>
                  results
                </span>
                . That's why we built this platform to bridge the gap between
                learning and employment.
              </p>

              {/* Quote */}
              <div className="quote-block">
                <span className="quote-mark">"</span>
                <p
                  style={{
                    fontSize: 14,
                    color: "#6a7494",
                    lineHeight: 1.75,
                    fontStyle: "italic",
                    paddingLeft: 8,
                    paddingTop: 20,
                    margin: 0,
                  }}
                >
                  Our mission is to provide a transparent window into the growth
                  of our students, allowing mentors and recruiters to see their
                  journey in real-time.
                </p>
              </div>

              {/* Checklist */}
              <div className="flex flex-col gap-3">
                {[
                  "Verified project history for every student",
                  "Cross-disciplinary talent: Web, Design, and Marketing",
                  "Real-world milestones and skill validation",
                ].map((item, i) => (
                  <div key={i} className="check-item">
                    <div className="check-icon">
                      <CheckCircle2 size={12} color="#22c55e" />
                    </div>
                    <span
                      style={{
                        fontSize: 14,
                        color: "#8090c0",
                        fontWeight: 500,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/Dashboard" className="btn-cta">
                  See How It Works
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3 8h10M9 4l4 4-4 4"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link to="/about" className="btn-ghost">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingPageAboutUs;
