"use client";

import { useState, type FormEvent } from "react";
import { contactEmails } from "@/shared/constants/site";
import { apiClient } from "@/shared/api/client";
import { FadeIn } from "@/shared/ui/motion-wrapper";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  MessageSquare,
  Calendar,
  Building2,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "For general inquiries and support",
    value: "Email BackendStack",
    action: "mailto:" + contactEmails.general,
    color: "blue",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri, 9am-6pm IST",
    value: "+91 63015 08340",
    action: "tel:+916301508340",
    color: "indigo",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our headquarters",
    value: "University Campus",
    action: "#",
    color: "violet",
  },
];

const colorClasses = {
  blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
  indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600",
  violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-600",
};

export default function ContactPage() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      await apiClient.post("/learning/contact", Object.fromEntries(new FormData(form)));
      form.reset();
      setStatus("Your message has been received.");
    } catch {
      setStatus("Unable to save your message. Check the fields and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-background to-violet-50/30 dark:from-indigo-950/20 dark:via-background dark:to-violet-950/10 -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left: Info */}
              <FadeIn>
                <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
                  Contact
                </p>
                <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight mb-6 leading-tight">
                  Let&apos;s start a{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">conversation</span>
                </h1>
                <p className="text-[17px] text-muted-foreground leading-relaxed mb-12 font-medium">
                  Whether you want to book a demo, get a custom quote, or just
                  learn more — we&apos;d love to hear from you. Our team typically
                  responds within 2 hours.
                </p>

                {/* Quick actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  <div className="flex items-start gap-4 p-5 rounded-3xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 group text-card-foreground">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-foreground mb-0.5">
                        Book a Demo
                      </h3>
                      <p className="text-[13px] text-muted-foreground font-medium">
                        See the platform live in 30 minutes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-3xl bg-card border border-border shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 group text-card-foreground">
                    <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/40 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Building2 className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-foreground mb-0.5">
                        Enterprise Sales
                      </h3>
                      <p className="text-[13px] text-muted-foreground font-medium">
                        Custom plans for large institutions
                      </p>
                    </div>
                  </div>
                </div>

                {/* Contact methods */}
                <div className="space-y-4">
                  {contactMethods.map((method) => (
                    <a
                      key={method.title}
                      href={method.action}
                      className="flex items-center gap-5 p-4 rounded-3xl hover:bg-card hover:shadow-xl hover:shadow-primary/15 hover:border-primary/30 border border-transparent transition-all duration-300 group"
                    >
                      <div className={`w-12 h-12 rounded-2xl ${colorClasses[method.color as keyof typeof colorClasses]} flex items-center justify-center transition-all duration-300 border border-transparent group-hover:border-border shadow-sm`}>
                        <method.icon className="w-5 h-5 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold text-foreground">
                          {method.title}
                        </p>
                        <p className="text-[14px] text-indigo-500 dark:text-indigo-400 font-bold">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </FadeIn>

              {/* Right: Form */}
              <FadeIn delay={0.2}>
                <div className="rounded-[2.5rem] border border-border bg-card p-10 shadow-2xl shadow-primary/15 relative overflow-hidden text-card-foreground">
                  {/* Subtle accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500" />
                  
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">
                      Send us a message
                    </h2>
                  </div>
                  
                  <form className="space-y-6" onSubmit={submit}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="firstName" className="text-[13px] font-bold text-foreground ml-1 uppercase tracking-wider">
                          First Name
                        </label>
                        <Input id="firstName" name="firstName" maxLength={100} required
                          placeholder="John"
                          className="h-12 rounded-2xl border-border bg-background focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all text-foreground"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="lastName" className="text-[13px] font-bold text-foreground ml-1 uppercase tracking-wider">
                          Last Name
                        </label>
                        <Input id="lastName" name="lastName" maxLength={100}
                          placeholder="Doe"
                          className="h-12 rounded-2xl border-border bg-background focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all text-foreground"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[13px] font-bold text-foreground ml-1 uppercase tracking-wider">
                        Work Email
                      </label>
                      <Input id="email" name="email" maxLength={255} required
                        type="email"
                        placeholder="john@institution.edu"
                        className="h-12 rounded-2xl border-border bg-background focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="institution" className="text-[13px] font-bold text-foreground ml-1 uppercase tracking-wider">
                        Institution
                      </label>
                      <Input id="institution" name="institution" maxLength={200}
                        placeholder="Your school or college name"
                        className="h-12 rounded-2xl border-border bg-background focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all text-foreground"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="message" className="text-[13px] font-bold text-foreground ml-1 uppercase tracking-wider">
                        Message
                      </label>
                      <Textarea id="message" name="message" maxLength={5000} required
                        placeholder="Tell us what you're looking for..."
                        rows={4}
                        className="rounded-2xl border-border bg-background focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 py-4 transition-all resize-none text-foreground"
                      />
                    </div>
                    <Button type="submit" disabled={sending} className="w-full h-14 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-[16px] font-bold shadow-xl shadow-primary/25 transform hover:-translate-y-1 transition-all">
                      {sending ? "Sending…" : "Send Message"}
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    <p className="text-[13px] text-muted-foreground text-center font-medium">
                      <span role="status">{status}</span>
                    </p>
                  </form>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
    </>
  );
}
