import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ClubsiteLogoVertical } from "./components/ClubsiteLogoVertical";
import bgImage from "../assets/f8225f591804098f3727f6f0f318f690828f4b07.png";

export default function App() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      // ⚠️ Replace YOUR_FORM_ID with your actual Formspree form ID
      // Sign up at https://formspree.io and create a form to get your ID
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Silently handle - user can retry
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0f172a]">
      {/* Background Image with Multiply Effect */}
      <div className="absolute inset-0">
        <img
          src={bgImage}
          alt=""
          className="w-full h-full object-cover opacity-30"
          style={{ mixBlendMode: "multiply" }}
        />
      </div>

      {/* Ambient Glows */}
      <div
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full blur-[100px] opacity-[0.08] pointer-events-none animate-pulse"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,0.6) 0%, transparent 70%)",
          animationDuration: "8s",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full blur-[100px] opacity-[0.05] pointer-events-none animate-pulse"
        style={{
          background: "radial-gradient(circle, rgba(14,165,233,0.6) 0%, transparent 70%)",
          animationDuration: "10s",
          animationDelay: "1s",
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        <div className="flex flex-col items-center max-w-[750px] w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-10 sm:mb-12"
          >
            <ClubsiteLogoVertical className="h-[240px] sm:h-[300px] md:h-[330px] w-auto drop-shadow-[0_4px_20px_rgba(0,0,0,0.5)]" />
          </motion.div>

          {/* Blue Divider Line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="w-16 h-[2px] mb-8 sm:mb-10"
            style={{ backgroundColor: "#38BDF8" }}
          />

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            className="text-center mb-4 sm:mb-5 px-4"
            style={{
              fontFamily: "'Cabinet Grotesk', Arial, sans-serif",
              fontSize: "clamp(1.75rem, 5vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: "#e2e8f0" }}>Your club's new home</span>
            <br />
            <span style={{ color: "#38BDF8" }}>is coming soon</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="text-center max-w-[1200px] mb-6 sm:mb-8 px-4"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
              fontWeight: 300,
              color: "rgba(226,232,240,0.55)",
              lineHeight: 1.6,
            }}
          >
            We're building a better way for Australian sporting clubs to get
            professional websites. Built for club volunteers, by club volunteers
            who actually understand how clubs work.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            onClick={() => setShowForm(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
            className="inline-block px-8 py-3.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 cursor-pointer border-none"
            style={{
              fontFamily: "'Cabinet Grotesk', Arial, sans-serif",
              fontSize: "1rem",
              fontWeight: 700,
              backgroundColor: "#38BDF8",
              color: "white",
              boxShadow: "0 2px 12px rgba(56,189,248,0.4)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#0ea5e9";
              e.currentTarget.style.boxShadow = "0 4px 16px rgba(56,189,248,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "#38BDF8";
              e.currentTarget.style.boxShadow = "0 2px 12px rgba(56,189,248,0.4)";
            }}
          >
            Register Interest
          </motion.button>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.75 }}
          className="absolute bottom-8 text-center"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.7rem",
            color: "rgba(226,232,240,0.22)",
          }}
        >
          © 2026 Clubsite
        </motion.div>
      </div>

      {/* Register Interest Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setShowForm(false);
                setSubmitted(false);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-[440px] rounded-2xl p-8 sm:p-10"
              style={{
                backgroundColor: "#1e293b",
                border: "1px solid rgba(56,189,248,0.15)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.5), 0 0 40px rgba(56,189,248,0.08)",
              }}
            >
              {/* Close button */}
              <button
                onClick={() => {
                  setShowForm(false);
                  setSubmitted(false);
                }}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 cursor-pointer border-none"
                style={{
                  backgroundColor: "rgba(255,255,255,0.05)",
                  color: "rgba(226,232,240,0.4)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.1)";
                  e.currentTarget.style.color = "rgba(226,232,240,0.8)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.05)";
                  e.currentTarget.style.color = "rgba(226,232,240,0.4)";
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>

              {submitted ? (
                /* Success State */
                <div className="text-center py-4">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ backgroundColor: "rgba(56,189,248,0.1)" }}
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="#38BDF8"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h2
                    style={{
                      fontFamily: "'Cabinet Grotesk', Arial, sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "#e2e8f0",
                      marginBottom: "0.5rem",
                    }}
                  >
                    You're on the list!
                  </h2>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.95rem",
                      color: "rgba(226,232,240,0.55)",
                      lineHeight: 1.6,
                    }}
                  >
                    We'll be in touch when Clubsite is ready to launch. Thanks for your interest.
                  </p>
                </div>
              ) : (
                /* Form State */
                <>
                  <h2
                    style={{
                      fontFamily: "'Cabinet Grotesk', Arial, sans-serif",
                      fontSize: "1.35rem",
                      fontWeight: 700,
                      color: "#e2e8f0",
                      marginBottom: "0.35rem",
                    }}
                  >
                    Register your interest
                  </h2>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.875rem",
                      color: "rgba(226,232,240,0.45)",
                      marginBottom: "1.75rem",
                      lineHeight: 1.5,
                    }}
                  >
                    Be first to know when we launch. No spam, just one email when we're ready.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
                  >
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.8rem",
                          fontWeight: 400,
                          color: "rgba(226,232,240,0.5)",
                          display: "block",
                          marginBottom: "0.35rem",
                        }}
                      >
                        Your name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. Sarah Mitchell"
                        style={{
                          width: "100%",
                          padding: "0.7rem 0.9rem",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(56,189,248,0.12)",
                          backgroundColor: "rgba(15,23,42,0.6)",
                          color: "#e2e8f0",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s",
                          boxSizing: "border-box",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.12)")}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.8rem",
                          fontWeight: 400,
                          color: "rgba(226,232,240,0.5)",
                          display: "block",
                          marginBottom: "0.35rem",
                        }}
                      >
                        Email address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="you@yourclub.com.au"
                        style={{
                          width: "100%",
                          padding: "0.7rem 0.9rem",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(56,189,248,0.12)",
                          backgroundColor: "rgba(15,23,42,0.6)",
                          color: "#e2e8f0",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s",
                          boxSizing: "border-box",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.12)")}
                      />
                    </div>

                    {/* Club Name */}
                    <div>
                      <label
                        htmlFor="club"
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.8rem",
                          fontWeight: 400,
                          color: "rgba(226,232,240,0.5)",
                          display: "block",
                          marginBottom: "0.35rem",
                        }}
                      >
                        Club name{" "}
                        <span style={{ color: "rgba(226,232,240,0.25)" }}>(optional)</span>
                      </label>
                      <input
                        type="text"
                        id="club"
                        name="club"
                        placeholder="e.g. Aberfeldie Sports Club"
                        style={{
                          width: "100%",
                          padding: "0.7rem 0.9rem",
                          borderRadius: "0.5rem",
                          border: "1px solid rgba(56,189,248,0.12)",
                          backgroundColor: "rgba(15,23,42,0.6)",
                          color: "#e2e8f0",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                          outline: "none",
                          transition: "border-color 0.2s",
                          boxSizing: "border-box",
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)")}
                        onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.12)")}
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="cursor-pointer border-none transition-all duration-300"
                      style={{
                        width: "100%",
                        padding: "0.75rem",
                        borderRadius: "0.5rem",
                        backgroundColor: submitting ? "#0c4a6e" : "#38BDF8",
                        color: "white",
                        fontFamily: "'Cabinet Grotesk', Arial, sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: 700,
                        marginTop: "0.25rem",
                        boxShadow: "0 2px 12px rgba(56,189,248,0.3)",
                        opacity: submitting ? 0.7 : 1,
                      }}
                      onMouseEnter={(e) => {
                        if (!submitting) e.currentTarget.style.backgroundColor = "#0ea5e9";
                      }}
                      onMouseLeave={(e) => {
                        if (!submitting) e.currentTarget.style.backgroundColor = "#38BDF8";
                      }}
                    >
                      {submitting ? "Sending..." : "Notify me at launch"}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
