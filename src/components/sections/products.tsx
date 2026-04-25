"use client";

import {
  SectionWrapper,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/motion-wrapper";
import {
  GraduationCap,
  School,
  Building2,
  Briefcase,
  FileText,
  Target,
  Code2,
  Bot,
  Users,
  DollarSign,
  MessageSquare,
  Bell,
  BarChart3,
  TrendingUp,
  UserCheck,
  BookOpen,
  ClipboardCheck,
  Award,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const products = [
  {
    title: "For Students",
    description:
      "Everything you need to build skills, prepare for careers, and launch your journey.",
    icon: GraduationCap,
    color: "from-blue-500/10 to-indigo-500/10",
    hoverBg: "hover:bg-blue-50",
    iconColor: "text-blue-600",
    iconBg: "bg-blue-100",
    borderColor: "border-blue-100",
    featureBg: "bg-blue-50/50",
    features: [
      { icon: FileText, label: "AI Resume Builder" },
      { icon: Target, label: "Career Prep" },
      { icon: Code2, label: "Coding Assessments" },
      { icon: Bot, label: "AI Tutor" },
    ],
  },
  {
    title: "For Schools",
    description:
      "Digitize operations and create a seamless experience for parents and teachers.",
    icon: School,
    color: "from-emerald-500/10 to-teal-500/10",
    hoverBg: "hover:bg-emerald-50",
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-100",
    borderColor: "border-emerald-100",
    featureBg: "bg-emerald-50/50",
    features: [
      { icon: Users, label: "Attendance System" },
      { icon: DollarSign, label: "Fee Management" },
      { icon: MessageSquare, label: "Parent Communication" },
      { icon: Bell, label: "Notice Board" },
    ],
  },
  {
    title: "For Colleges",
    description:
      "Transform your career cell into a data-driven powerhouse.",
    icon: Building2,
    color: "from-violet-500/10 to-purple-500/10",
    hoverBg: "hover:bg-violet-50",
    iconColor: "text-violet-600",
    iconBg: "bg-violet-100",
    borderColor: "border-violet-100",
    featureBg: "bg-violet-50/50",
    features: [
      { icon: BarChart3, label: "Career Dashboard" },
      { icon: TrendingUp, label: "Analytics & Reports" },
      { icon: UserCheck, label: "Partner Tools" },
      { icon: Award, label: "Student Rankings" },
    ],
  },
  {
    title: "For Businesses",
    description:
      "Find, train, and assess talent with modern AI-powered tools.",
    icon: Briefcase,
    color: "from-amber-500/10 to-orange-500/10",
    hoverBg: "hover:bg-amber-50",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    borderColor: "border-amber-100",
    featureBg: "bg-amber-50/50",
    features: [
      { icon: BookOpen, label: "Training Platform" },
      { icon: Users, label: "Hiring Suite" },
      { icon: ClipboardCheck, label: "Assessments" },
      { icon: BarChart3, label: "Workforce Analytics" },
    ],
  },
];

export function ProductsSection() {
  return (
    <SectionWrapper className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-indigo-50/50 rounded-full blur-3xl opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-[13px] font-bold text-indigo-500 uppercase tracking-widest mb-3">
            Products
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-900 tracking-tight mb-4">
            One platform,{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">every stakeholder</span>
          </h2>
          <p className="text-[16px] text-slate-500 leading-relaxed">
            Purpose-built tools for every part of the education ecosystem.
            Modular, powerful, and designed to work together.
          </p>
        </div>

        {/* Product Cards */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.12}>
          {products.map((product) => (
            <StaggerItem key={product.title}>
              <div className={`group relative rounded-3xl border ${product.borderColor} bg-white p-8 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-500 overflow-hidden`}>
                {/* Subtle gradient background on hover */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${product.iconBg} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:shadow-md`}
                    >
                      <product.icon className={`w-6 h-6 ${product.iconColor}`} />
                    </div>
                    <Link
                      href="/products"
                      className="p-2 rounded-full bg-slate-50 group-hover:bg-white group-hover:shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-1 group-hover:translate-x-0"
                    >
                      <ArrowRight className={`w-5 h-5 ${product.iconColor}`} />
                    </Link>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-3">
                    {product.title}
                  </h3>
                  <p className="text-[15px] text-slate-500 leading-relaxed mb-8">
                    {product.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {product.features.map((feature) => (
                      <div
                        key={feature.label}
                        className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl ${product.featureBg} group-hover:bg-white border border-transparent group-hover:border-${product.borderColor} transition-all duration-300 shadow-sm shadow-transparent group-hover:shadow-indigo-500/5`}
                      >
                        <feature.icon className={`w-4 h-4 ${product.iconColor} flex-shrink-0 opacity-80`} />
                        <span className="text-[13px] font-semibold text-slate-700">
                          {feature.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
