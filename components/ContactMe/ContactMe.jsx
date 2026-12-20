"use client";

import React, { useState } from "react";
import MenuBar from "../MenuBar/MenuBar";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Link from "next/link";
import { toast, ToastContainer } from "react-toastify";

const ContactMe = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const githubUrl =
    process.env.NEXT_PUBLIC_GITHUB_LINK || "https://github.com/Sharad10-10";
  const linkedinUrl =
    process.env.NEXT_PUBLIC_LINKEDIN_LINK ||
    "https://www.linkedin.com/in/sharad-ghimire-14a0362ab/";
  const emailUrl =
    process.env.NEXT_PUBLIC_EMAIL_LINK || "mailto:contact@sharad-ghimire.com.np";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.userName.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill out all required fields to send me a message.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok || !result?.success) {
        toast.error(
          result?.message || "Something went wrong. Please try again later."
        );
        return;
      }

      setFormData({ userName: "", email: "", message: "" });
      toast.success(result.message);
    } catch {
      toast.error("Network error. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contactSection"
      aria-labelledby="contact-heading"
      className="pt-20 pb-28"
    >
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Get in Touch
        </span>
        <h2
          id="contact-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
        >
          Contact Me
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300 sm:text-base">
          Have a project in mind or want to connect? Drop me a message below.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-7 md:grid-cols-12">
        <div className="flex flex-col gap-6 md:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            <MenuBar menubarTitle="~/about" />

            <div className="flex flex-col items-center gap-4 p-7 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-4xl shadow-lg shadow-indigo-500/25">
                👋
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                  Sharad Ghimire
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  IT Specialist &amp; Full Stack Developer
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 text-xl">
                <Link
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-xl border border-black/5 bg-slate-100 p-3.5 text-slate-700 transition hover:scale-105 hover:bg-slate-200 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                >
                  <FaGithub />
                </Link>
                <Link
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-xl border border-black/5 bg-slate-100 p-3.5 text-[#0A66C2] transition hover:scale-105 hover:bg-slate-200 dark:border-white/10 dark:bg-slate-800 dark:hover:bg-slate-700"
                >
                  <FaLinkedin />
                </Link>
                <Link
                  href={emailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Send email"
                  className="rounded-xl border border-black/5 bg-slate-100 p-3.5 text-indigo-600 transition hover:scale-105 hover:bg-slate-200 dark:border-white/10 dark:bg-slate-800 dark:text-indigo-400 dark:hover:bg-slate-700"
                >
                  <MdEmail />
                </Link>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            <MenuBar menubarTitle="~/available" />
            <div className="flex flex-col gap-3 p-6">
              <div className="relative flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-emerald-500" />
                <span className="absolute h-3 w-3 rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Available for work
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Open to freelance projects and full-time opportunities.
                Let&apos;s discuss how I can help with your next project!
              </p>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/60 bg-white/75 shadow-[0_8px_30px_rgba(31,38,135,0.08)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_8px_30px_rgba(0,0,0,0.35)] md:col-span-7">
          <MenuBar menubarTitle="~/contactMe" />
          <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium text-slate-800 dark:text-slate-200"
                htmlFor="userName"
              >
                Name
              </label>
              <input
                value={formData.userName}
                onChange={handleInputChange}
                className="rounded-xl border border-black/10 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-800/80 dark:text-white"
                type="text"
                name="userName"
                id="userName"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium text-slate-800 dark:text-slate-200"
                htmlFor="email"
              >
                Email
              </label>
              <input
                value={formData.email}
                onChange={handleInputChange}
                className="rounded-xl border border-black/10 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-800/80 dark:text-white"
                type="email"
                name="email"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                className="text-sm font-medium text-slate-800 dark:text-slate-200"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={handleInputChange}
                className="rounded-xl border border-black/10 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-slate-800/80 dark:text-white"
                rows={5}
                name="message"
                id="message"
                placeholder="Tell me about your project or opportunity..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 py-3 text-sm font-medium text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting... Please wait" : "Send me a message"}
            </button>
          </form>
        </div>
      </div>

      <footer className="mt-16 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>Built with ❤️ © {new Date().getFullYear()} — Sharad Ghimire</p>
      </footer>

      <ToastContainer position="bottom-right" />
    </section>
  );
};

export default ContactMe;