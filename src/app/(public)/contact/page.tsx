"use client";

import { use, useState, type FormEvent } from "react";
import { contactEmails } from "@/shared/constants/site";
import { apiClient } from "@/shared/api/client";
import brand from "@/shared/components/layout/brand.module.css";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Textarea } from "@/shared/ui/textarea";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { plan, lesson } = use(searchParams);
  const selected = typeof plan === "string" && plan.length <= 100 ? plan.trim() : "";
  const title = typeof lesson === "string" && lesson.length <= 250 ? lesson.trim() : "";
  const message = selected
    ? "I’m interested in the " + selected + ". Which courses, formats and support options are included?"
    : title ? "I have a question about the lesson “" + title + "”. " : "";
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
    <div className={brand.brand}>
      <section className="mx-auto grid min-h-screen max-w-5xl content-center gap-10 px-5 pb-20 pt-28 sm:px-8 md:grid-cols-[1fr_1.25fr] md:gap-16">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Contact BackendStack</h1>
          <p className="mt-5 leading-7 text-muted-foreground">
            Ask about a lesson, report a problem or check what a plan includes.
            For code questions, include the exercise name and the error you saw.
          </p>
          <div className="mt-6 grid gap-3 font-semibold text-primary">
            <a className="flex items-center gap-3 hover:underline" href={"mailto:" + contactEmails.general}>
              <Mail size={18} aria-hidden /> Email BackendStack
            </a>
            <a className="flex items-center gap-3 hover:underline" href="tel:+916301508340">
              <Phone size={18} aria-hidden /> +91 63015 08340
            </a>
          </div>
        </div>
        <form id="enquiry" onSubmit={submit} className="min-w-0 scroll-mt-24 space-y-5 rounded-2xl border bg-card p-5 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight">Send a message</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold">
              First name
              <Input name="firstName" autoComplete="given-name" maxLength={100} required className="h-12 bg-background font-normal" />
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Last name (optional)
              <Input name="lastName" autoComplete="family-name" maxLength={100} className="h-12 bg-background font-normal" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold">
            Email
            <Input type="email" name="email" autoComplete="email" maxLength={255} required className="h-12 bg-background font-normal" />
          </label>
          <label className="grid gap-2 text-sm font-semibold">
            Message
            <Textarea id="message" name="message" key={message} defaultValue={message}
              maxLength={5000} required rows={5} className="min-h-36 bg-background font-normal" />
          </label>
          <Button type="submit" disabled={sending} className="h-12 w-full text-base font-semibold">
            {sending ? "Sending…" : "Send message"} <ArrowRight size={17} aria-hidden />
          </Button>
          <p role="status" className="text-sm empty:hidden">{status}</p>
        </form>
      </section>
    </div>
  );
}
