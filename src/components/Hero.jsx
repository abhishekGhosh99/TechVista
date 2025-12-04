import { useState, useEffect } from "react";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden px-4 sm:px-6 lg:p-10"
      id="home"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
        {/* Animated gradient blur effect */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          <div
            className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600 rounded-full blur-3xl opacity-20 animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-20 lg:py-0">
          <div
            className={`flex flex-col justify-center space-y-8 transition-all duration-1000 order-2 lg:order-none ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight">
                Master{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-indigo-400">
                  Tech Skills
                </span>
                <br />
                Anytime, Anywhere
              </h1>
            </div>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-purple-200 font-sans font-light leading-relaxed max-w-xl">
              Unlock your potential with world-class instructors. Learn
              cutting-edge technologies, build real-world projects, and
              transform your career in the digital age.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/40 transition-all duration-300 transform hover:scale-105 active:scale-95 font-heading">
                Start Learning Today
              </button>
              <button className="px-8 py-4 border-2 border-purple-500/50 text-purple-200 font-semibold rounded-xl hover:bg-purple-500/10 transition-all duration-300 font-heading">
                Explore Courses
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-purple-500/20">
              <div>
                <p className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                  10K+
                </p>
                <p className="text-sm text-purple-300 font-sans mt-2">
                  Active Students
                </p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                  500+
                </p>
                <p className="text-sm text-purple-300 font-sans mt-2">
                  Courses
                </p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                  95%
                </p>
                <p className="text-sm text-purple-300 font-sans mt-2">
                  Success Rate
                </p>
              </div>
            </div>
          </div>

          <div
            className={`relative h-96 lg:h-full min-h-96 flex items-center justify-center transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            {/* Glow effect behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>

            <div className="relative w-80 h-80 lg:w-120 lg:h-120 rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl shadow-purple-500/20 backdrop-blur-sm mt-8 lg:mt-0 order-1 lg:order-none">
              <img
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=600&fit=crop&q=80"
                alt="Tech Learning and Code Development"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
