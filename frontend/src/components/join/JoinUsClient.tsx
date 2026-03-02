"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Check } from "lucide-react";
import Reveal from "@/components/arc/shared/Reveal";

export default function JoinUsClient() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "submitting" | "success"
  >("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("submitting");

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          position: formData.get("position"),
          portfolio: formData.get("portfolio"),
          message: formData.get("message"),
        }),
      });

      if (!response.ok) {
  const errorData = await response.json();
  console.error("API ERROR:", errorData);
  throw new Error("Failed");
}

      setFormStatus("success");
      e.currentTarget.reset();
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
      setFormStatus("idle");
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#F5F1E8]">
      
      {/* ================= LEFT IMAGE ================= */}
      <div className="hidden md:block relative h-full w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop')] bg-cover bg-center"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-12 left-12 text-white p-8 bg-black/30 backdrop-blur-sm">
          <h3 className="text-xl font-playfair mb-2">
            Join LSVA
          </h3>
          <p className="font-light text-sm opacity-80">
            We seek architects, designers and thinkers who value precision.
          </p>
        </div>
      </div>

      {/* ================= RIGHT FORM ================= */}
      <div className="flex items-center justify-center p-8 md:p-24">
        <div className="w-full max-w-md">

          {formStatus === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} />
              </div>

              <h2 className="text-3xl font-playfair mb-4 text-[#722f37]">
                Application Sent
              </h2>

              <p className="text-[#722f37]/60 mb-8">
                Thank you for applying. Our team will review your profile.
              </p>

              <button
                onClick={() => setFormStatus("idle")}
                className="px-6 py-3 border border-[#722f37] text-[#722f37] uppercase tracking-widest text-sm hover:bg-[#722f37] hover:text-white transition-all"
              >
                Apply Again
              </button>
            </motion.div>
          ) : (
            <>
              <Reveal>
                <h1 className="text-5xl font-playfair mb-4 text-[#722f37]">
                  Join Us
                </h1>
                <p className="text-[#722f37]/60 mb-12 font-light">
                  Be part of a studio driven by vision and precision.
                </p>
              </Reveal>

              <form onSubmit={handleSubmit} className="space-y-8">

                <Reveal delay={0.1}>
                  <InputField id="name" label="Full Name" required />
                </Reveal>

                <Reveal delay={0.2}>
                  <InputField id="email" label="Email" type="email" required />
                </Reveal>

                <Reveal delay={0.3}>
                  <InputField id="position" label="Position Applying For" required />
                </Reveal>

                <Reveal delay={0.4}>
                  <InputField id="portfolio" label="Portfolio Link" />
                </Reveal>

                <Reveal delay={0.5}>
                  <TextareaField id="message" label="Why do you want to join LSVA?" required />
                </Reveal>

                <Reveal delay={0.6}>
                  <button
                    type="submit"
                    disabled={formStatus === "submitting"}
                    className="w-full mt-4 py-3 border border-[#722f37] text-[#722f37] uppercase tracking-widest text-sm transition-all hover:bg-[#722f37] hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {formStatus === "submitting"
                      ? "Submitting..."
                      : "Submit Application"}
                  </button>
                </Reveal>

              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= REUSABLE INPUT ================= */

function InputField({
  id,
  label,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="group relative">
      <input
        type={type}
        name={id}
        id={id}
        required={required}
        placeholder=" "
        className="peer w-full border-b border-[#722f37]/20 py-2 bg-transparent outline-none transition-colors focus:border-[#722f37] text-[#722f37]"
      />
      <label
        htmlFor={id}
        className="absolute left-0 top-0 -translate-y-6 text-xs text-[#722f37]/50 transition-all peer-placeholder-shown:translate-y-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-[#722f37]/40 peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[#722f37]"
      >
        {label}
      </label>
    </div>
  );
}

/* ================= REUSABLE TEXTAREA ================= */

function TextareaField({
  id,
  label,
  required = false,
}: {
  id: string;
  label: string;
  required?: boolean;
}) {
  return (
    <div className="group relative">
      <textarea
        name={id}
        id={id}
        required={required}
        rows={4}
        placeholder=" "
        className="peer w-full border-b border-[#722f37]/20 py-2 bg-transparent outline-none transition-colors focus:border-[#722f37] text-[#722f37] resize-none"
      />
      <label
        htmlFor={id}
        className="absolute left-0 top-0 -translate-y-6 text-xs text-[#722f37]/50 transition-all peer-placeholder-shown:translate-y-2 peer-placeholder-shown:text-base peer-placeholder-shown:text-[#722f37]/40 peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-[#722f37]"
      >
        {label}
      </label>
    </div>
  );
}