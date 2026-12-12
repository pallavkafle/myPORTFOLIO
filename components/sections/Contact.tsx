"use client";

import { motion } from "framer-motion";
import { Copy, Check } from "lucide-react";
import { FormEvent, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteConfig } from "@/lib/data/site";

type FormState = { name: string; email: string; message: string; website: string };
const initialState: FormState = { name: "", email: "", message: "", website: "" };

export default function Contact() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((current) => ({ ...current, [field]: e.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus("error");
      setMessage("All fields are required.");
      return;
    }
    try {
      setStatus("loading");
      setMessage("");
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      if (!response.ok) throw new Error("Contact request failed");
      setStatus("success");
      setMessage("Message sent. I'll be in touch!");
      setFormState(initialState);
    } catch {
      setStatus("error");
      setMessage(`Failed to send. Email me: ${siteConfig.email}`);
    }
  };

  const label = status === "loading" ? "Sending..." : status === "success" ? "Sent!" : "Let's connect";

  return (
    <section id="contact" className="relative z-10 mx-auto max-w-6xl px-5 py-16 lg:px-8">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55 }} className="lg:sticky lg:top-32">
          <SectionHeading
            label="Contact"
            title={<span className="text-text">Let&apos;s build <span className="bg-gradient-to-r from-yellow-400 to-yellow-300 bg-clip-text text-transparent">something.</span></span>}
            subtitle="Got a project, an internship, or a question? I take freelance work: websites, web apps and AI features."
          />
          <div className="mt-10 space-y-6">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-slate-300">Direct Email</p>
              <button type="button" onClick={handleCopyEmail} className="group flex items-center gap-3 text-lg font-medium text-text transition-colors hover:text-white">
                {siteConfig.email}
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-400/20 bg-white/5 transition-colors group-hover:border-slate-300/50">
                  {copied ? <Check size={14} className="text-yellow-400" /> : <Copy size={14} className="text-slate-300 group-hover:text-white" />}
                </span>
              </button>
            </div>
            <div className="flex gap-5 pt-4">
              <a href={siteConfig.socials.github} target="_blank" rel="noreferrer" className="text-sm text-slate-300 transition-colors hover:text-white">GitHub</a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer" className="text-sm text-slate-300 transition-colors hover:text-white">LinkedIn</a>
              <a href={siteConfig.socials.instagram} target="_blank" rel="noreferrer" className="text-sm text-slate-300 transition-colors hover:text-white">Instagram</a>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: 0.1 }}>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 rounded-3xl border border-slate-400/20 bg-[#1e242c]/65 p-6 md:p-10">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300">Name</span>
                <input type="text" value={formState.name} onChange={handleChange("name")} className="w-full border-b border-slate-400/20 bg-transparent pb-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-yellow-400" placeholder="Your name" required />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300">Email</span>
                <input type="email" value={formState.email} onChange={handleChange("email")} className="w-full border-b border-slate-400/20 bg-transparent pb-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-yellow-400" placeholder="Your email" required />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-slate-300">Message</span>
              <textarea value={formState.message} onChange={handleChange("message")} rows={4} className="w-full resize-none border-b border-slate-400/20 bg-transparent pb-3 text-sm text-white outline-none transition-colors placeholder:text-slate-400 focus:border-yellow-400" placeholder="What are you working on?" required />
            </label>

            <div aria-hidden="true" className="hidden">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={formState.website} onChange={handleChange("website")} />
            </div>

            <div className="flex flex-col items-center justify-between gap-6 pt-4 sm:flex-row">
              <span role="status" aria-live="polite" className={`text-sm ${status === "success" ? "text-yellow-400" : status === "error" ? "text-red-400" : "text-slate-300"}`}>{message}</span>
              <MagneticButton type="submit" shape="circle" variant="outline" strength={0.15} disabled={status === "loading"} className="shrink-0">
                {label}
              </MagneticButton>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}