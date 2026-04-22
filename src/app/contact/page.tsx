"use client";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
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
    value: "hello@gnanadhan.com",
    action: "mailto:hello@gnanadhan.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon-Fri, 9am-6pm IST",
    value: "+91 90000 00000",
    action: "tel:+919000000000",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our headquarters",
    value: "Hyderabad, India",
    action: "#",
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="pt-32 pb-24 lg:pt-40 lg:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Left: Info */}
              <FadeIn>
                <p className="text-[13px] font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                  Contact
                </p>
                <h1 className="text-4xl sm:text-5xl font-bold text-neutral-900 tracking-tight mb-6">
                  Let&apos;s start a{" "}
                  <span className="text-neutral-400">conversation</span>
                </h1>
                <p className="text-[16px] text-neutral-500 leading-relaxed mb-12">
                  Whether you want to book a demo, get a custom quote, or just
                  learn more — we&apos;d love to hear from you. Our team typically
                  responds within 2 hours.
                </p>

                {/* Quick actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                    <Calendar className="w-5 h-5 text-neutral-400 mt-0.5" />
                    <div>
                      <h3 className="text-[14px] font-semibold text-neutral-900 mb-0.5">
                        Book a Demo
                      </h3>
                      <p className="text-[13px] text-neutral-500">
                        See the platform live in 30 minutes
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                    <Building2 className="w-5 h-5 text-neutral-400 mt-0.5" />
                    <div>
                      <h3 className="text-[14px] font-semibold text-neutral-900 mb-0.5">
                        Enterprise Sales
                      </h3>
                      <p className="text-[13px] text-neutral-500">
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
                      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-neutral-50 transition-colors duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-900 transition-colors duration-300">
                        <method.icon className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-[14px] font-semibold text-neutral-900">
                          {method.title}
                        </p>
                        <p className="text-[13px] text-neutral-400">
                          {method.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </FadeIn>

              {/* Right: Form */}
              <FadeIn delay={0.2}>
                <div className="rounded-2xl border border-neutral-200/60 bg-white p-8 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageSquare className="w-5 h-5 text-neutral-400" />
                    <h2 className="text-lg font-semibold text-neutral-900">
                      Send us a message
                    </h2>
                  </div>
                  <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                          First Name
                        </label>
                        <Input
                          placeholder="John"
                          className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px]"
                        />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                          Last Name
                        </label>
                        <Input
                          placeholder="Doe"
                          className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                        Work Email
                      </label>
                      <Input
                        type="email"
                        placeholder="john@institution.edu"
                        className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                        Institution
                      </label>
                      <Input
                        placeholder="Your school or college name"
                        className="h-11 rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px]"
                      />
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-neutral-700 mb-1.5">
                        Message
                      </label>
                      <Textarea
                        placeholder="Tell us what you're looking for..."
                        rows={4}
                        className="rounded-xl border-neutral-200 focus:border-neutral-400 text-[14px] resize-none"
                      />
                    </div>
                    <Button className="w-full h-11 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-[14px] font-medium">
                      Send Message
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <p className="text-[12px] text-neutral-400 text-center">
                      We typically respond within 2 hours during business days.
                    </p>
                  </form>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
