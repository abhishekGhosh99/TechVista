import { useState } from "react";
import { FiMail, FiUser, FiMessageSquare, FiArrowRight } from "react-icons/fi";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("Form submitted:", formData);
      setSubmitted(true);
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section
      className="w-full relative py-20 md:py-32 px-4 sm:px-6 lg:px-8"
      id="contact"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 -z-10" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Get in Touch
          </h2>
          <p className="text-lg text-purple-200 font-light">
            Have questions? We'd love to hear from you. Send us a message and
            we'll respond as soon as possible.
          </p>
        </div>

        {/* Form Container */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-28">
          {/* Form */}
          <div className="animate-fade-in-up">
            {submitted && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 text-sm animate-fade-in-up">
                Thank you! Your message has been sent successfully. We'll get
                back to you soon.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="group">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-4 text-cyan-400/60 text-lg" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={`w-full pl-12 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 hover:bg-slate-800 ${
                      errors.name ? "border-red-500/50" : "border-purple-500/30"
                    }`}
                  />
                </div>
                {errors.name && (
                  <p className="text-red-400 text-xs mt-2">{errors.name}</p>
                )}
              </div>

              {/* Email Field */}
              <div className="group">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="absolute left-4 top-4 text-cyan-400/60 text-lg" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className={`w-full pl-12 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 hover:bg-slate-800 ${
                      errors.email
                        ? "border-red-500/50"
                        : "border-purple-500/30"
                    }`}
                  />
                </div>
                {errors.email && (
                  <p className="text-red-400 text-xs mt-2">{errors.email}</p>
                )}
              </div>

              {/* Message Field */}
              <div className="group">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-white mb-2"
                >
                  Message
                </label>
                <div className="relative">
                  <FiMessageSquare className="absolute left-4 top-4 text-cyan-400/60 text-lg" />
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    className={`w-full pl-12 pr-4 py-3 bg-slate-800/50 border rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:border-cyan-400 hover:bg-slate-800 resize-none ${
                      errors.message
                        ? "border-red-500/50"
                        : "border-purple-500/30"
                    }`}
                  />
                </div>
                {errors.message && (
                  <p className="text-red-400 text-xs mt-2">{errors.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 via-purple-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
              >
                Send Message
                <FiArrowRight className="text-lg group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* White thin divider line between form and contact details */}
          <div className="hidden md:block absolute left-1/2 top-1/3 bottom-1/3 w-px bg-gradient-to-b from-transparent via-white/30 to-transparent transform -translate-x-1/2" />

          {/* Right Side Info */}
          <div
            className="hidden md:flex flex-col justify-center animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="space-y-8">
              {/* Contact Info Items */}
              {[
                {
                  icon: FiMail,
                  title: "Email",
                  content: "support@techvista.com",
                  color: "cyan",
                },
                {
                  icon: FiUser,
                  title: "Support Hours",
                  content: "Mon - Fri, 9:00 AM - 6:00 PM",
                  color: "purple",
                },
                {
                  icon: FiMessageSquare,
                  title: "Response Time",
                  content: "We typically respond within 24 hours",
                  color: "indigo",
                },
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={index}
                    className="flex gap-4 p-4 rounded-xl bg-gradient-to-r from-slate-800/30 to-slate-800/10 border border-purple-500/20 hover:border-cyan-500/30 transition-all duration-300"
                  >
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-${item.color}-500/20 to-${item.color}-600/20 flex items-center justify-center`}
                    >
                      <IconComponent
                        className={`text-${item.color}-400 text-xl`}
                      />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-purple-200 text-sm">{item.content}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
