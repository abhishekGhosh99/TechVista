import {
  FiCode,
  FiTarget,
  FiTrendingUp,
  FiShield,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const Features = () => {
  const features = [
    {
      icon: FiCode,
      title: "Advanced Learning",
      description:
        "Master cutting-edge technologies with our comprehensive, hands-on courses designed by industry experts.",
      color: "from-cyan-400 to-cyan-500",
    },
    {
      icon: FiTarget,
      title: "Personalized Path",
      description:
        "AI-powered learning paths tailored to your skill level and career goals for optimal progress.",
      color: "from-purple-400 to-purple-500",
    },
    {
      icon: FiTrendingUp,
      title: "Career Growth",
      description:
        "Accelerate your career with industry-recognized certifications and real-world project experience.",
      color: "from-indigo-400 to-indigo-500",
    },
    {
      icon: FiShield,
      title: "Secure Platform",
      description:
        "Enterprise-grade security ensures your data and progress are protected at all times.",
      color: "from-rose-400 to-rose-500",
    },
    {
      icon: FiUsers,
      title: "Community Support",
      description:
        "Connect with thousands of learners, mentors, and industry professionals in our vibrant community.",
      color: "from-emerald-400 to-emerald-500",
    },
    {
      icon: FiZap,
      title: "Live Sessions",
      description:
        "Interact with instructors in real-time sessions, ask questions, and get instant feedback.",
      color: "from-amber-400 to-amber-500",
    },
  ];

  return (
    <section
      className="w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900"
      id="features"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-purple-200/80 max-w-2xl mx-auto leading-relaxed">
            Everything you need to accelerate your learning journey and achieve
            your goals
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-slate-800/40 via-purple-900/20 to-slate-800/40 rounded-2xl p-8 border border-purple-500/10 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Gradient Border Effect on Hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, rgba(34, 211, 238, 0.2), rgba(168, 85, 247, 0.2))`,
                  }}
                />

                {/* Icon Container */}
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} mb-6 text-white shadow-lg`}
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-purple-200/70 leading-relaxed text-sm md:text-base">
                  {feature.description}
                </p>

                {/* Decorative Element */}
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-cyan-500/5 to-transparent rounded-full -z-10 blur-2xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
