"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  GitBranch,
  LinkIcon,
  Download,
} from "lucide-react";

import { contact } from "@/data/contact";

export default function Contact() {
  return (
    <section
      id="contact"
      className="flex min-h-screen items-center justify-center px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-5xl rounded-3xl border border-cyan-500/20 bg-white/5 p-10 backdrop-blur-xl"
      >
        <h2 className="mb-4 text-center text-5xl font-bold text-white">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-slate-400">
          Have an AI, Machine Learning or Software Engineering opportunity?
          Feel free to reach out. I'm always open to discussing projects,
          research, internships and collaborations.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Email */}

          <a
            href={`mailto:${contact.email}`}
            className="group flex items-center gap-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <Mail className="text-cyan-400 transition group-hover:scale-110" />

            <div>
              <p className="text-sm text-slate-400">
                Email
              </p>

              <p className="text-white break-all">
                {contact.email}
              </p>
            </div>
          </a>

          {/* Phone */}

          <a
            href={`tel:${contact.phone.split(",")[0].trim()}`}
            className="group flex items-center gap-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <Phone className="text-cyan-400 transition group-hover:scale-110" />

            <div>
              <p className="text-sm text-slate-400">
                Phone
              </p>

              <p className="text-white">
                {contact.phone}
              </p>
            </div>
          </a>

          {/* Location */}

          <div className="group flex items-center gap-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">
            <MapPin className="text-cyan-400 transition group-hover:scale-110" />

            <div>
              <p className="text-sm text-slate-400">
                Location
              </p>

              <p className="text-white">
                Bahadurgarh, Haryana
              </p>
            </div>
          </div>

          {/* GitHub */}

          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <GitBranch className="text-cyan-400 transition group-hover:scale-110" />

            <div>
              <p className="text-sm text-slate-400">
                GitHub
              </p>

              <p className="text-white">
                View Profile
              </p>
            </div>
          </a>

          {/* LinkedIn */}

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6 transition hover:border-cyan-400 hover:bg-cyan-500/20"
          >
            <LinkIcon className="text-cyan-400 transition group-hover:scale-110" />

            <div>
              <p className="text-sm text-slate-400">
                LinkedIn
              </p>

              <p className="text-white">
                Connect with me
              </p>
            </div>
          </a>

          {/* Resume */}

          <a
            href={contact.resume}
            download
            className="group flex items-center justify-center gap-3 rounded-2xl bg-cyan-400 p-6 font-semibold text-black transition hover:scale-105 hover:bg-cyan-300"
          >
            <Download className="transition group-hover:rotate-12" />

            Download Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}