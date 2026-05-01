"use client";

import { FadeIn } from "@/components/ui/motion-wrapper";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
    value: "gnanadhanhub@gmail.com",
    action: "mailto:gnanadhanhub@gmail.com",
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
  return (
    <>
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-white to-violet-50/30 -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left: Info */}
              <FadeIn>
                <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
                  Contact
                </p>
                <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-6 leading-tight">
                  Let&apos;s start a{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">conversation</span>
                </h1>
                <p className="text-[17px] text-slate-500 leading-relaxed mb-12 font-medium">
                  Whether you want to book a demo, get a custom quote, or just
                  learn more — we&apos;d love to hear from you. Our team typically
                  responds within 2 hours.
                </p>

                {/* Quick actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                  <div className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-indigo-100 transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Calendar className="w-5 h-5 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900 mb-0.5">
                        Book a Demo
                      </h3>
                      <p className="text-[13px] text-slate-500 font-medium">
                        See the platform live in 30 minutes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-5 rounded-3xl bg-white border border-slate-200/60 shadow-sm hover:shadow-lg hover:border-violet-100 transition-all duration-300 group">
                    <div className="w-10 h-10 rounded-xl bg-violet-50 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Building2 className="w-5 h-5 text-violet-600" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-slate-900 mb-0.5">
                        Enterprise Sales
                      </h3>
                      <p className="text-[13px] text-slate-500 font-medium">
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
                      className="flex items-center gap-5 p-4 rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-100/60 border border-transparent transition-all duration-300 group"
                    >
                      <div className={`w-12 h-12 rounded-2xl ${colorClasses[method.color as keyof typeof colorClasses]} flex items-center justify-center transition-all duration-300 border border-transparent group-hover:border-white shadow-sm`}>
                        <method.icon className="w-5 h-5 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-[15px] font-bold text-slate-900">
                          {method.title}
                        </p>
                        <p className="text-[14px] text-indigo-500 font-bold">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </FadeIn>

              {/* Right: Form */}
              <FadeIn delay={0.2}>
                <div className="rounded-[2.5rem] border border-slate-200/60 bg-white p-10 shadow-2xl shadow-indigo-500/5 relative overflow-hidden">
                  {/* Subtle accent line */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500" />
                  
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-indigo-600" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">
                      Send us a message
                    </h2>
                  </div>
                  
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">
                          First Name
                        </label>
                        <Input
                          placeholder="John"
                          className="h-12 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">
                          Last Name
                        </label>
                        <Input
                          placeholder="Doe"
                          className="h-12 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">
                        Work Email
                      </label>
                      <Input
                        type="email"
                        placeholder="john@institution.edu"
                        className="h-12 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">
                        Institution
                      </label>
                      <Input
                        placeholder="Your school or college name"
                        className="h-12 rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-bold text-slate-700 ml-1 uppercase tracking-wider">
                        Message
                      </label>
                      <Textarea
                        placeholder="Tell us what you're looking for..."
                        rows={4}
                        className="rounded-2xl border-slate-200 focus:border-indigo-400 focus:ring-indigo-100 text-[15px] px-5 py-4 transition-all resize-none"
                      />
                    </div>
                    <Button className="w-full h-14 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white text-[16px] font-bold shadow-xl shadow-indigo-500/20 transform hover:-translate-y-1 transition-all">
                      Send Message
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    <p className="text-[13px] text-slate-400 text-center font-medium">
                      We typically respond within 2 hours during business days.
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
